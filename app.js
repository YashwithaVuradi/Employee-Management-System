
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();

const app = express();

// Enable CORS for React frontend
app.use(cors({
    origin: "http://localhost:5173"
}));

// Middleware to parse incoming JSON request bodies
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Employee Management API Running"
    });
});

// Import and mount employee routes
const employeeRoutes = require("./routes/employeeRoutes");
app.use("/api/employees", employeeRoutes);

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: "Route Not Found"
    });
});

// Start server after database connection succeeds
const PORT = process.env.PORT || 5000;

async function startServer() {
    await connectDB();

    app.listen(PORT, () => {
        console.log("Employee Management API Started");
        console.log(`http://localhost:${PORT}`);
    });
}

startServer();
