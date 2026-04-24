import { useEffect, useState } from "react";
import { getCurrentUser } from "../../services/authService";
import {
  getSubscription,
  createSubscription,
} from "../../services/subscriptionService";
import { Link } from "react-router-dom";

function Subscription() {
  const [user, setUser] = useState(null);
  const [subscription, setSubscription] = useState(null);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const currentUser = await getCurrentUser();

    if (currentUser) {
      setUser(currentUser);
      loadSubscription(currentUser.id);
    }
  };

  const loadSubscription = async (userId) => {
    const { data } = await getSubscription(userId);
    setSubscription(data);
  };

  const handleSubscribe = async (plan) => {
  const confirmPayment = window.confirm(
    `Proceed with ${plan} payment?`
  );

  if (!confirmPayment) return;

  const { error } = await createSubscription(user.id, plan);

  if (error) {
    alert(error.message);
    return;
  }

  alert("Payment successful. Subscription activated!");
  loadSubscription(user.id);
};

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Subscription Plans</h2>

      <div className="mb-3">
        <Link to="/dashboard" className="btn btn-outline-secondary">
          Back to Dashboard
        </Link>
      </div>

      {subscription ? (
        <div className="card p-4 shadow-sm mb-4">
          <h4>Current Plan</h4>
          <p><strong>Plan:</strong> {subscription.plan}</p>
          <p><strong>Status:</strong> {subscription.status}</p>
          <p><strong>Ends:</strong> {subscription.end_date}</p>
        </div>
      ) : (
        <div className="row">
          <div className="col-md-6 mb-3">
            <div className="card p-4 shadow-sm">
              <h4>Monthly</h4>
              <p>₹499 / month</p>
              <button
                className="btn btn-primary"
                onClick={() => handleSubscribe("monthly")}
              >
                Choose Monthly
              </button>
            </div>
          </div>

          <div className="col-md-6 mb-3">
            <div className="card p-4 shadow-sm">
              <h4>Yearly</h4>
              <p>₹4999 / year</p>
              <button
                className="btn btn-success"
                onClick={() => handleSubscribe("yearly")}
              >
                Choose Yearly
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Subscription;