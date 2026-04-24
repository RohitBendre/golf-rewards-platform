import { useEffect, useState } from "react";
import { getCurrentUser } from "../../services/authService";
import {
  addScore,
  getScores,
  deleteOldScores,
} from "../../services/scoreService";
import { Link } from "react-router-dom";

function Scores() {
  const [user, setUser] = useState(null);
  const [score, setScore] = useState("");
  const [playedOn, setPlayedOn] = useState("");
  const [scores, setScores] = useState([]);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const currentUser = await getCurrentUser();

    if (currentUser) {
      setUser(currentUser);
      loadScores(currentUser.id);
    }
  };

  const loadScores = async (userId) => {
    const { data } = await getScores(userId);
    setScores(data || []);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (score < 1 || score > 45) {
      alert("Score must be between 1 and 45");
      return;
    }

    const { error } = await addScore(user.id, score, playedOn);

    if (error) {
      alert(error.message);
      return;
    }

    await deleteOldScores(user.id);
    await loadScores(user.id);

    setScore("");
    setPlayedOn("");
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">My Golf Scores</h2>
      <div className="mb-3">
       <Link to="/dashboard" className="btn btn-outline-secondary">
        Back to Dashboard
       </Link>
      </div>

      <form onSubmit={handleSubmit} className="card p-4 mb-4 shadow-sm">
        <input
          type="number"
          className="form-control mb-3"
          placeholder="Enter Score"
          value={score}
          onChange={(e) => setScore(e.target.value)}
          required
        />

        <input
          type="date"
          className="form-control mb-3"
          value={playedOn}
          onChange={(e) => setPlayedOn(e.target.value)}
          required
        />

        <button className="btn btn-primary">Add Score</button>
      </form>

      <div className="card p-4 shadow-sm">
        <h4>Latest Scores</h4>

        {scores.length === 0 ? (
          <p>No scores added yet.</p>
        ) : (
          <table className="table mt-3">
            <thead>
              <tr>
                <th>Date</th>
                <th>Score</th>
              </tr>
            </thead>

            <tbody>
              {scores.map((item) => (
                <tr key={item.id}>
                  <td>{item.played_on}</td>
                  <td>{item.score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Scores;