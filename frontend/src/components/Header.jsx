import React, { useContext } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";
const Header = () => {

  const navigate = useNavigate();

  const { isLoggedIn, setIsLoggedIn } = useContext(AuthContext);

  const handleLogout = async () => {

    try {

      const response = await axios.post(
        "http://localhost:7000/api/logout"
      );

      localStorage.removeItem("token");
      localStorage.removeItem("user");

      setIsLoggedIn(false);

      toast.success(response.data.message);

      navigate("/login");

    }
    catch (error) {

      toast.error(
          error.response?.data?.message ||
          "Something went wrong"
      );
    }

  };

  return (

    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow">

      <div className="container">

        <Link className="navbar-brand fw-bold" to="/">
          Event Management Portal
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="navbarNav"
        >

          <ul className="navbar-nav ms-auto align-items-center">

            {!isLoggedIn ? (

              <>
                <li className="nav-item mx-2">

                  <Link
                    className="nav-link text-white"
                    to="/login"
                  >
                    Login
                  </Link>

                </li>

                <li className="nav-item mx-2">

                  <Link
                    className="nav-link text-white"
                    to="/register"
                  >
                    Register
                  </Link>

                </li>
              </>

            ) : (

              <>
                <li className="nav-item mx-3">

                  <Link
                    className="nav-link text-white"
                    to="/"
                  >
                    Home
                  </Link>

                </li>
                <li className="nav-item mx-3">

                  <Link
                    className="nav-link text-white"
                    to="/events"
                  >
                    Events
                  </Link>

                </li>

                <li className="nav-item dropdown">

                  <a
                    className="nav-link"
                    href="#"
                    role="button"
                    data-bs-toggle="dropdown"
                  >

                    <img
                      src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                      alt="Profile"
                      width="40"
                      height="40"
                      className="rounded-circle border border-light"
                    />

                  </a>

                  <ul className="dropdown-menu dropdown-menu-end">

                    <li>

                      <Link
                        className="dropdown-item"
                        to="/profile"
                      >
                        Profile
                      </Link>

                    </li>

                    <li>

                      <Link
                        className="dropdown-item"
                        to="/dashboard"
                      >
                        Dashboard
                      </Link>

                    </li>

                    <li>

                      <Link
                        className="dropdown-item"
                        to="/create-event"
                      >
                        Create Event
                      </Link>

                    </li>
                    <li>

                      <Link
                          className="dropdown-item"
                          to="/my-events"
                      >
                          My Events
                      </Link>

                  </li>
                  <li>
                      <Link
                          className="dropdown-item"
                          to="/registered-events"
                      >
                          Registered Events
                      </Link>
                  </li>
                    <li>
                      <hr className="dropdown-divider" />
                    </li>

                    <li>

                      <button
                        className="dropdown-item text-danger"
                        onClick={handleLogout}
                      >
                        Logout
                      </button>

                    </li>

                  </ul>

                </li>

              </>

            )}

          </ul>

        </div>

      </div>

    </nav>

  );
};

export default Header;