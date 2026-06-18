import React, { useEffect, useState } from "react";
import axios from "axios";

const Dashboard = () => {

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    const [eventsCreated, setEventsCreated] = useState(0);
    const [eventsRegistered, setEventsRegistered] = useState(0);
    const [totalParticipants, setTotalParticipants] = useState(0);
    const [upcomingEvents, setUpcomingEvents] = useState(0);

    useEffect(() => {

        fetchDashboardData();

    }, []);

    const fetchDashboardData = async () => {

        try {

            const createdResponse = await axios.get(
                `http://localhost:7000/api/dashboard/events-created/${user._id}`
            );

            const registeredResponse = await axios.get(
                `http://localhost:7000/api/dashboard/events-registered/${user._id}`
            );

            const participantsResponse = await axios.get(
                `http://localhost:7000/api/dashboard/total-participants/${user._id}`
            );

            const upcomingResponse = await axios.get(
                `http://localhost:7000/api/dashboard/upcoming-events/${user._id}`
            );

            setEventsCreated(
                createdResponse.data.count
            );

            setEventsRegistered(
                registeredResponse.data.count
            );

            setTotalParticipants(
                participantsResponse.data.count
            );

            setUpcomingEvents(
                upcomingResponse.data.count
            );

        }
        catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="container mt-5">

            <h1 className="text-center text-primary mb-5">

                Welcome, {user.fullName} 👋

            </h1>

            <div className="row">

                <div className="col-md-6 mb-4">

                    <div className="card shadow text-center">

                        <div className="card-body">

                            <h3 className="text-primary">
                                Events Created
                            </h3>

                            <h1>
                                {eventsCreated}
                            </h1>

                        </div>

                    </div>

                </div>

                <div className="col-md-6 mb-4">

                    <div className="card shadow text-center">

                        <div className="card-body">

                            <h3 className="text-success">
                                Events Registered
                            </h3>

                            <h1>
                                {eventsRegistered}
                            </h1>

                        </div>

                    </div>

                </div>

                <div className="col-md-6 mb-4">

                    <div className="card shadow text-center">

                        <div className="card-body">

                            <h3 className="text-warning">
                                Total Participants
                            </h3>

                            <h1>
                                {totalParticipants}
                            </h1>

                        </div>

                    </div>

                </div>

                <div className="col-md-6 mb-4">

                    <div className="card shadow text-center">

                        <div className="card-body">

                            <h3 className="text-danger">
                                Upcoming Events
                            </h3>

                            <h1>
                                {upcomingEvents}
                            </h1>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default Dashboard;