import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
const EditProfile = () => {

    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));

    const [fullName, setFullName] = useState(user.fullName);
    const [phone, setPhone] = useState(user.phone || "");
    const [gender, setGender] = useState(user.gender || "");
    const [address, setAddress] = useState(user.address || "");
    const [dateOfBirth, setDateOfBirth] = useState(user.dateOfBirth || "");

    const handleUpdate = async (e) => {

        e.preventDefault();

        try {

            const response = await axios.put(
                `http://localhost:7000/api/profile/update/${user._id}`,
                {
                    fullName,
                    phone,
                    gender,
                    address,
                    dateOfBirth
                }
            );

            localStorage.setItem(
                "user",
                JSON.stringify(response.data.user)
            );

            toast.success(response.data.message);

            navigate("/profile");

        } catch (error) {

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
                style={{ maxWidth: "600px" }}
            >

                <h2 className="text-center mb-4">
                    Edit Profile
                </h2>

                <form onSubmit={handleUpdate}>

                    <div className="mb-3">
                        <label className="form-label">
                            Full Name
                        </label>

                        <input
                            type="text"
                            className="form-control"
                            value={fullName}
                            onChange={(e) =>
                                setFullName(e.target.value)
                            }
                            required
                        />
                    </div>

                    <div className="mb-3">

                        <label className="form-label">
                            Phone Number
                        </label>

                        <input
                            type="text"
                            className="form-control"
                            value={phone}
                            onChange={(e) =>
                                setPhone(e.target.value)
                            }
                        />

                    </div>

                    <div className="mb-3">

                        <label className="form-label">
                            Gender
                        </label>

                        <select
                            className="form-select"
                            value={gender}
                            onChange={(e) =>
                                setGender(e.target.value)
                            }
                        >
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>

                    </div>

                    <div className="mb-3">

                        <label className="form-label">
                            Address
                        </label>

                        <textarea
                            className="form-control"
                            rows="3"
                            value={address}
                            onChange={(e) =>
                                setAddress(e.target.value)
                            }
                        />

                    </div>

                    <div className="mb-4">

                        <label className="form-label">
                            Date Of Birth
                        </label>

                        <input
                            type="date"
                            className="form-control"
                            value={dateOfBirth}
                            onChange={(e) =>
                                setDateOfBirth(e.target.value)
                            }
                        />

                    </div>

                    <div className="row">

                        <div className="col">
                            <button
                                type="submit"
                                className="btn btn-primary w-100"
                            >
                                Save Changes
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

export default EditProfile;