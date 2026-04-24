import { useEffect, useState } from "react";
import { getCurrentUser } from "../../services/authService";
import { supabase } from "../../services/supabase";
import { useNavigate, Link } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  const [isAdmin, setIsAdmin] = useState(false);
  const [users, setUsers] = useState([]);
  const [winners, setWinners] = useState([]);

  useEffect(() => {
    checkAdmin();
  }, []);

  const checkAdmin = async () => {
    const user = await getCurrentUser();

    if (!user) {
      navigate("/login");
      return;
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (profile?.role !== "admin") {
      navigate("/dashboard");
      return;
    }

    setIsAdmin(true);
    loadData();
  };

  const loadData = async () => {
    const { data: usersData } = await supabase
      .from("profiles")
      .select("*");

    const { data: winnersData } = await supabase
      .from("winners")
      .select("*")
      .order("created_at", { ascending: false });

    setUsers(usersData || []);
    setWinners(winnersData || []);
  };

  const markPaid = async (id) => {
    await supabase
      .from("winners")
      .update({ payment_status: "paid" })
      .eq("id", id);

    loadData();
  };

  const rejectWinner = async (id) => {
    await supabase
      .from("winners")
      .update({ payment_status: "rejected" })
      .eq("id", id);

    loadData();
  };

  if (!isAdmin) return null;

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between mb-4">
        <h2>Admin Dashboard</h2>

        <Link
          to="/dashboard"
          className="btn btn-outline-secondary"
        >
          Back
        </Link>
      </div>

      <div className="row mb-4">
        <div className="col-md-6">
          <div className="card p-4 shadow-sm">
            <h5>Total Users</h5>
            <h2>{users.length}</h2>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card p-4 shadow-sm">
            <h5>Total Winners</h5>
            <h2>{winners.length}</h2>
          </div>
        </div>
      </div>

      <div className="card p-4 shadow-sm">
        <h4 className="mb-3">Winner Verification</h4>

        {winners.length === 0 ? (
          <p>No winners yet.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Match</th>
                <th>Prize</th>
                <th>Status</th>
                <th>Proof</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {winners.map((item) => (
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
                        View
                      </a>
                    ) : (
                      "Pending Upload"
                    )}
                  </td>

                  <td className="d-flex gap-2">
                    <button
                      className="btn btn-sm btn-success"
                      onClick={() => markPaid(item.id)}
                    >
                      Approve & Pay
                    </button>

                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => rejectWinner(item.id)}
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;