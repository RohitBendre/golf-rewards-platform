import { useEffect, useState } from "react";
import { getCurrentUser } from "../../services/authService";
import {
  getCharities,
  getUserCharity,
  saveUserCharity,
} from "../../services/charityService";
import { Link } from "react-router-dom";

function Charity() {
  const [user, setUser] = useState(null);
  const [charities, setCharities] = useState([]);
  const [charityId, setCharityId] = useState("");
  const [donationPercent, setDonationPercent] = useState(10);
  const [saved, setSaved] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const currentUser = await getCurrentUser();

    if (!currentUser) return;

    setUser(currentUser);

    const { data: charityList } = await getCharities();
    setCharities(charityList || []);

    const { data: selected } = await getUserCharity(currentUser.id);

    if (selected) {
      setSaved(selected);
      setCharityId(selected.charity_id);
      setDonationPercent(selected.donation_percent);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (donationPercent < 10) {
      alert("Minimum donation is 10%");
      return;
    }

    const { error } = await saveUserCharity(
      user.id,
      charityId,
      donationPercent
    );

    if (error) {
      alert(error.message);
      return;
    }

    alert("Charity preference saved!");
    loadData();
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Choose Charity</h2>

      <div className="mb-3">
        <Link to="/dashboard" className="btn btn-outline-secondary">
          Back to Dashboard
        </Link>
      </div>

      {saved && (
        <div className="card p-3 mb-4 shadow-sm">
          <p><strong>Selected:</strong> {saved.charities?.name}</p>
          <p><strong>Donation:</strong> {saved.donation_percent}%</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
        <select
          className="form-select mb-3"
          value={charityId}
          onChange={(e) => setCharityId(e.target.value)}
          required
        >
          <option value="">Select Charity</option>

          {charities.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          className="form-control mb-3"
          value={donationPercent}
          min="10"
          onChange={(e) => setDonationPercent(e.target.value)}
          required
        />

        <button className="btn btn-primary">
          Save Preference
        </button>
      </form>
    </div>
  );
}

export default Charity;