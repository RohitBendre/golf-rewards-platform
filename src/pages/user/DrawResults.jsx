import { useEffect, useState } from "react";
import {
  getLatestDraw,
  runMonthlyDraw,
  simulateDraw,
} from "../../services/drawService";
import { getCurrentUser } from "../../services/authService";
import { supabase } from "../../services/supabase";
import { Link } from "react-router-dom";

function DrawResults() {
  const [draw, setDraw] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [simulation, setSimulation] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    await loadRole();
    await loadDraw();
  };

  const loadRole = async () => {
    const user = await getCurrentUser();

    if (!user) return;

    const { data } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    setIsAdmin(data?.role === "admin");
  };

  const loadDraw = async () => {
    const { data } = await getLatestDraw();
    setDraw(data);
  };

  const handleRunDraw = async () => {
    const { error } = await runMonthlyDraw();

    if (error) {
      alert(error.message);
      return;
    }

    alert("Monthly draw completed!");
    loadDraw();
  };

  const handleSimulation = async () => {
    const result = await simulateDraw();
    setSimulation(result);
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Monthly Draw Results</h2>

      <div className="mb-3">
        <Link to="/dashboard" className="btn btn-outline-secondary">
          Back to Dashboard
        </Link>
      </div>

      {isAdmin && (
        <div className="d-flex gap-2 mb-4">
          <button
            className="btn btn-primary"
            onClick={handleRunDraw}
          >
            Run Official Draw
          </button>

          <button
            className="btn btn-warning"
            onClick={handleSimulation}
          >
            Run Simulation
          </button>
        </div>
      )}

      {simulation && (
        <div className="card p-4 shadow-sm mb-4">
          <h5>Simulation Result</h5>
          <p><strong>Numbers:</strong> {simulation.winningNumbers}</p>
          <p>3-Match Winners: {simulation.match3}</p>
          <p>4-Match Winners: {simulation.match4}</p>
          <p>5-Match Winners: {simulation.match5}</p>
        </div>
      )}

      {draw ? (
        <div className="card p-4 shadow-sm">
          <h4>{draw.draw_month}</h4>
          <p><strong>Winning Numbers:</strong> {draw.winning_numbers}</p>
          <p><strong>Status:</strong> {draw.status}</p>
        </div>
      ) : (
        <p>No draw available yet.</p>
      )}
    </div>
  );
}

export default DrawResults;