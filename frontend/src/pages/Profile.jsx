import React from "react";
import { useNavigate } from "react-router-dom";

const Profile = () => {

    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));

    return (
        <div className="container mt-5">

            <div
                className="card shadow mx-auto p-4"
                style={{ maxWidth: "500px" }}
            >

                <div className="text-center">

                    <img
                        src={
                            user?.profilePic ||
                            "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                        }
                        alt="Profile"
                        className="rounded-circle mb-3"
                        width="150"
                        height="150"
                    />

                    <h3>{user?.fullName}</h3>

                    <p className="text-muted">
                        {user?.email}
                    </p>

                </div>

                <hr />

                <div className="mb-3">
                    <strong>Phone Number :</strong>
                    <p>{user?.phone || "Not Provided"}</p>
                </div>

                <div className="mb-3">
                    <strong>Gender :</strong>
                    <p>{user?.gender || "Not Provided"}</p>
                </div>

                <div className="mb-3">
                    <strong>Date Of Birth :</strong>
                    <p>{user?.dateOfBirth || "Not Provided"}</p>
                </div>

                <div className="mb-3">
                    <strong>Address :</strong>
                    <p>{user?.address || "Not Provided"}</p>
                </div>

                <div className="d-grid gap-3">

                    <button
                        className="btn btn-primary"
                        onClick={() => navigate("/edit-profile")}
                    >
                        Edit Profile
                    </button>

                    <button
                        className="btn btn-outline-danger"
                        onClick={() => navigate("/change-password")}
                    >
                        Change Password
                    </button>

                </div>

            </div>

        </div>
    );
};

export default Profile;