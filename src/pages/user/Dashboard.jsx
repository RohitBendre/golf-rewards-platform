import { useEffect, useState } from "react";
import { getCurrentUser, signOutUser } from "../../services/authService";
import { getSubscription } from "../../services/subscriptionService";
import { getUserCharity } from "../../services/charityService";
import { supabase } from "../../services/supabase";
import { useNavigate, Link } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [subscription, setSubscription] = useState(null);
  const [charity, setCharity] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      navigate("/login");
      return;
    }

    setUser(currentUser);

    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", currentUser.id)
      .single();

    setIsAdmin(profile?.role === "admin");

    const { data: subData } = await getSubscription(currentUser.id);
    setSubscription(subData);

    const { data: charityData } = await getUserCharity(currentUser.id);
    setCharity(charityData);
  };

  const handleLogout = async () => {
    await signOutUser();
    navigate("/login");
  };

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold text-success mb-1">
            Welcome Back
          </h2>
          <p className="text-muted mb-0">
            {user?.email}
          </p>
        </div>

        <button
          className="btn btn-outline-danger"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="card border-0 shadow p-4 h-100">
            <h6 className="text-muted">Membership</h6>
            <h4 className="text-success text-capitalize">
              {subscription?.plan || "No Plan"}
            </h4>
            <p className="mb-0">
              {subscription?.status || "-"}
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow p-4 h-100">
            <h6 className="text-muted">Charity</h6>
            <h5>
              {charity?.charities?.name ||
                "Not Selected"}
            </h5>
            <p className="mb-0">
              {charity
                ? `${charity.donation_percent}% Donation`
                : "-"}
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow p-4 h-100">
            <h6 className="text-muted">Rewards</h6>
            <h5 className="text-warning">
              Monthly Prize Draws
            </h5>
            <p className="mb-0">
              Active Member Access
            </p>
          </div>
        </div>
      </div>

      <div className="d-flex gap-3 flex-wrap">
        <Link to="/scores" className="btn btn-success">
          Scores
        </Link>

        <Link to="/subscription" className="btn btn-dark">
          Plans
        </Link>

        <Link to="/charity" className="btn btn-warning">
          Charity
        </Link>

        <Link to="/draw-results" className="btn btn-primary">
          Draws
        </Link>

        <Link to="/winnings" className="btn btn-info">
          Winnings
        </Link>

        {isAdmin && (
          <Link to="/admin" className="btn btn-danger">
            Admin
          </Link>
        )}
      </div>
    </div>
  );
}

export default Dashboard;