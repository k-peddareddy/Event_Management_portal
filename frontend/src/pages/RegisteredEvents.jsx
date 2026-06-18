import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
const RegisteredEvents = () => {

    const navigate = useNavigate();

    const [registrations, setRegistrations] = useState([]);

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    useEffect(() => {

        fetchRegistrations();

    }, []);

    const fetchRegistrations = async () => {

        try {

            const response = await axios.get(
                `http://localhost:7000/api/registration/user/${user._id}`
            );

            setRegistrations(response.data);

        }
        catch (error) {

            console.log(error);

        }

    };

    const handleCancelRegistration = async (id) => {

        try {

            const response = await axios.delete(
                `http://localhost:7000/api/registration/delete/${id}`
            );

            toast.success(response.data.message);

            setRegistrations(

                registrations.filter(

                    (registration) =>
                        registration._id !== id

                )

            );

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

            <h1 className="text-center text-primary mb-5">
                Registered Events
            </h1>

            <div className="row">

                {

                    registrations.map(

                        (registration) => (

                            <div
                                className="col-md-4 mb-4"
                                key={registration._id}
                            >

                                <div className="card shadow h-100">

                                    <div className="card-body">

                                        <h4 className="text-primary">

                                            {
                                                registration.event
                                                    .eventName
                                            }

                                        </h4>

                                        <span className="badge bg-success mb-3">

                                            {
                                                registration.event
                                                    .category
                                            }

                                        </span>

                                        <p>

                                            <strong>
                                                Venue:
                                            </strong>{" "}

                                            {
                                                registration.event
                                                    .venue
                                            }

                                        </p>

                                        <p>

                                            <strong>
                                                Date:
                                            </strong>{" "}

                                            {
                                                registration.event
                                                    .date
                                            }

                                        </p>

                                        <div className="d-flex gap-2">

                                            <button
                                                className="btn btn-outline-primary flex-fill"
                                                onClick={() =>
                                                    navigate(
                                                        `/events/${registration.event._id}`
                                                    )
                                                }
                                            >
                                                View Event
                                            </button>

                                            <button
                                                className="btn btn-danger flex-fill"
                                                onClick={() => {

                                                    if (

                                                        window.confirm(
                                                            "Cancel registration?"
                                                        )

                                                    ) {

                                                        handleCancelRegistration(
                                                            registration._id
                                                        );

                                                    }

                                                }}
                                            >
                                                Cancel
                                            </button>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        )

                    )

                }

            </div>

        </div>

    );

};

export default RegisteredEvents;