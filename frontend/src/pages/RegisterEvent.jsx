import React, { useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
const RegisterEvent = () => {

    const { id } = useParams();

    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));

    const [name, setName] = useState(user.fullName);
    const [email, setEmail] = useState(user.email);
    const [mobile, setMobile] = useState("");

    const handleRegister = async (e) => {

        e.preventDefault();

        try {

            const response = await axios.post(
                "http://localhost:7000/api/registration/register",
                {
                    userId: user._id,
                    eventId: id,
                    name,
                    email,
                    mobile
                }
            );

            toast.success(response.data.message);

            navigate("/registered-events");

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
                style={{ maxWidth: "600px" }}
            >

                <h2 className="text-center text-primary mb-4">
                    Register For Event
                </h2>

                <form onSubmit={handleRegister}>

                    <div className="mb-3">

                        <label>Name</label>

                        <input
                            type="text"
                            className="form-control"
                            value={name}
                            onChange={(e) =>
                                setName(e.target.value)
                            }
                            required
                        />

                    </div>

                    <div className="mb-3">

                        <label>Email</label>

                        <input
                            type="email"
                            className="form-control"
                            value={email}
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                            required
                        />

                    </div>

                    <div className="mb-4">

                        <label>Mobile Number</label>

                        <input
                            type="text"
                            className="form-control"
                            value={mobile}
                            onChange={(e) =>
                                setMobile(e.target.value)
                            }
                            required
                        />

                    </div>

                    <button className="btn btn-primary w-100">
                        Register
                    </button>

                </form>

            </div>

        </div>

    );

};

export default RegisterEvent;