const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db");

const logger = require("./middleware/loggerMiddleware");
const errorHandler = require("./middleware/errorMiddleware");

const userRoutes = require("./routes/userRoutes");
const feedbackRoutes = require("./routes/feedbackRoutes");

dotenv.config();

connectDB();

const app = express();

app.use(express.json());

app.use(cors());

app.use(logger);

app.get("/", (req, res) => {
  res.json({
    message: "Feedback Tracker API Running"
  });
});

app.use("/api/users", userRoutes);

app.use("/api/feedbacks", feedbackRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});