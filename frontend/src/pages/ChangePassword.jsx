import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
const ChangePassword = () => {

    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));

    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleChangePassword = async (e) => {

        e.preventDefault();

        if (newPassword.length < 6) {
            return toast.warning("Password should contain at least 6 characters");
            
        }

        if (newPassword !== confirmPassword) {
            return toast.warning("Password does not match");
        }

        try {

            const response = await axios.put(

                `http://localhost:7000/api/profile/change-password/${user._id}`,

                {
                    currentPassword,
                    newPassword
                }

            );

            toast.success(response.data.message);

            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");

            navigate("/profile");

        }
        catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Something went wrong"
            );

        }

    };

    return (

        <div className="container mt-5">

            <div
                className="card shadow mx-auto p-4"
                style={{ maxWidth: "500px" }}
            >

                <h2 className="text-center mb-4">
                    Change Password
                </h2>

                <form onSubmit={handleChangePassword}>

                    <div className="mb-3">

                        <label className="form-label">
                            Current Password
                        </label>

                        <input
                            type="password"
                            className="form-control"
                            value={currentPassword}
                            onChange={(e) =>
                                setCurrentPassword(e.target.value)
                            }
                            required
                        />

                    </div>

                    <div className="mb-3">

                        <label className="form-label">
                            New Password
                        </label>

                        <input
                            type="password"
                            className="form-control"
                            value={newPassword}
                            onChange={(e) =>
                                setNewPassword(e.target.value)
                            }
                            required
                        />

                    </div>

                    <div className="mb-4">

                        <label className="form-label">
                            Confirm Password
                        </label>

                        <input
                            type="password"
                            className="form-control"
                            value={confirmPassword}
                            onChange={(e) =>
                                setConfirmPassword(e.target.value)
                            }
                            required
                        />

                    </div>

                    <div className="row">

                        <div className="col">

                            <button
                                className="btn btn-primary w-100"
                            >
                                Update Password
                            </button>

                        </div>

                        <div className="col">

                            <button
                                type="button"
                                className="btn btn-outline-secondary w-100"
                                onClick={() => navigate("/profile")}
                            >
                                Cancel
                            </button>

                        </div>

                    </div>

                </form>

            </div>

        </div>

    );

};

export default ChangePassword;