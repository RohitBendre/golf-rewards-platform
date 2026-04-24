import { useEffect, useState } from "react";
import { getCurrentUser } from "../../services/authService";
import { supabase } from "../../services/supabase";
import { Link } from "react-router-dom";

function Winnings() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const user = await getCurrentUser();

    if (!user) return;

    const { data } = await supabase
      .from("winners")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    setItems(data || []);
  };

  const handleUpload = async (file, winnerId) => {
    const fileName = `${Date.now()}-${file.name}`;

    const { error: uploadError } = await supabase.storage
      .from("winner-proofs")
      .upload(fileName, file);

    if (uploadError) {
      alert(uploadError.message);
      return;
    }

    const { data } = supabase.storage
      .from("winner-proofs")
      .getPublicUrl(fileName);

    await supabase
      .from("winners")
      .update({
        proof_url: data.publicUrl,
      })
      .eq("id", winnerId);

    alert("Proof uploaded successfully!");
    loadData();
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">My Winnings</h2>

      <div className="mb-3">
        <Link to="/dashboard" className="btn btn-outline-secondary">
          Back to Dashboard
        </Link>
      </div>

      {items.length === 0 ? (
        <p>No winnings yet.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Match</th>
              <th>Prize</th>
              <th>Status</th>
              <th>Proof</th>
            </tr>
          </thead>

          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.match_type}</td>
                <td>₹{item.prize_amount}</td>
                <td>{item.payment_status}</td>

                <td>
                  {item.proof_url ? (
                    <a
                      href={item.proof_url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View Proof
                    </a>
                  ) : (
                    <input
                      type="file"
                      onChange={(e) =>
                        handleUpload(
                          e.target.files[0],
                          item.id
                        )
                      }
                    />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Winnings;