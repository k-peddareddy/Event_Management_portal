import React from "react";
import { useNavigate } from "react-router-dom";
import image1 from '../assets/image1.jpg'
const Home = () => {

  const navigate = useNavigate();

  return (
    <>
      {/* Hero Section */}
      <div className="bg-light py-5">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-md-6">
              <h1 className="display-4 fw-bold text-primary">
                Event Management Portal
              </h1>

              <p className="lead mt-3">
                Organize, manage and participate in events effortlessly.
                Discover exciting events, register online, and stay updated
                with upcoming activities.
              </p>

              <button
                className="btn btn-primary btn-lg me-3"
                onClick={() => navigate("/events")}
              >
                Explore Events
              </button>

              <button
                className="btn btn-outline-primary btn-lg"
                onClick={() => {

                  const token = localStorage.getItem("token");

                  if (token) {
                    navigate("/create-event");
                  }
                  else {
                    navigate("/login");
                  }

                }}
              >
                Create Event
              </button>

            </div>

            <div className="col-md-6 text-center">
              <img
                src={image1}
                alt="Event"
                className="img-fluid rounded shadow"
              />
            </div>

          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container py-5">

        <h2 className="text-center text-primary mb-5">
          Why Choose Us?
        </h2>

        <div className="row">

          <div className="col-md-4 mb-4">
            <div className="card shadow h-100">

              <div className="card-body text-center">

                <h4 className="text-primary">
                  🎉 Event Creation
                </h4>

                <p>
                  Easily create and manage events with complete details.
                </p>

              </div>

            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card shadow h-100">

              <div className="card-body text-center">

                <h4 className="text-primary">
                  📝 Online Registration
                </h4>

                <p>
                  Participants can register quickly and securely.
                </p>

              </div>

            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card shadow h-100">

              <div className="card-body text-center">

                <h4 className="text-primary">
                  📅 Event Scheduling
                </h4>

                <p>
                  Keep track of upcoming events and important dates.
                </p>

              </div>

            </div>
          </div>

        </div>

      </div>

      {/* Statistics Section */}
    </>
  );
};

export default Home;