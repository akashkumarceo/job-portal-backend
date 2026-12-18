const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Job Portal API is Running"
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    server: "Render",
    application: "Job Portal"
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});