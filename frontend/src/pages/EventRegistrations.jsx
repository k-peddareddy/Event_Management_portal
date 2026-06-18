import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const EventRegistrations = () => {

    const { id } = useParams();

    const [registrations, setRegistrations] = useState([]);

    useEffect(() => {

        fetchRegistrations();

    }, []);

    const fetchRegistrations = async () => {

        try {

            const response = await axios.get(
                `http://localhost:7000/api/registration/event/${id}`
            );

            setRegistrations(response.data);

        }
        catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="container mt-5">

            <h1 className="text-primary text-center mb-5">
                Event Registrations
            </h1>

            <div className="card shadow">

                <div className="card-body">

                    <table className="table table-striped">

                        <thead>

                            <tr>

                                <th>Name</th>
                                <th>Email</th>
                                <th>Mobile</th>

                            </tr>

                        </thead>

                        <tbody>

                            {
                                registrations.map(
                                    (registration) => (

                                        <tr
                                            key={registration._id}
                                        >

                                            <td>
                                                {registration.name}
                                            </td>

                                            <td>
                                                {registration.email}
                                            </td>

                                            <td>
                                                {registration.mobile}
                                            </td>

                                        </tr>

                                    )
                                )
                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

};

export default EventRegistrations;