import { Link } from "react-router-dom";

function Home() {
  return (
    <div
      className="min-vh-100 d-flex align-items-center"
      style={{
        background:
          "linear-gradient(135deg, #0f172a, #14532d)",
        color: "white",
      }}
    >
      <div className="container text-center">
        <h1 className="display-3 fw-bold mb-3">
          Play Golf. Win Rewards.
        </h1>

        <p className="lead mb-4">
          Enter your latest scores, support charities,
          and join exclusive monthly prize draws.
        </p>

        <div className="d-flex justify-content-center gap-3 flex-wrap">
          <Link
            to="/register"
            className="btn btn-warning btn-lg px-4"
          >
            Join Now
          </Link>

          <Link
            to="/login"
            className="btn btn-outline-light btn-lg px-4"
          >
            Member Login
          </Link>
        </div>

        <div className="row mt-5 g-4">
          <div className="col-md-4">
            <div className="bg-white text-dark p-4 rounded shadow">
              <h5>Track Scores</h5>
              <p className="mb-0">
                Save your last 5 Stableford scores.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="bg-white text-dark p-4 rounded shadow">
              <h5>Monthly Draws</h5>
              <p className="mb-0">
                Win exciting monthly rewards.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="bg-white text-dark p-4 rounded shadow">
              <h5>Support Charity</h5>
              <p className="mb-0">
                Part of membership supports causes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;