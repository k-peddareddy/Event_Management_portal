const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

const PORT = process.env.PORT || 7000;

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("Connected to MongoDB");
})
.catch((error) => {
    console.log("MongoDB connection failed", error);
});

app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require("./routes/auth.route");

app.use("/api", authRoutes);
const profileRoutes = require("./routes/profile.route");
app.use("/api/profile", profileRoutes);
const eventRoutes = require("./routes/event.route");
app.use("/api/event", eventRoutes);
const registrationRoutes =require("./routes/registration.route");
app.use(
    "/api/registration",
    registrationRoutes
);
const dashboardRoutes = require("./routes/dashboard.route");
app.use(
    "/api/dashboard",
    dashboardRoutes
);
app.listen(PORT, () => {
    console.log(`Server started at port ${PORT}`);
});