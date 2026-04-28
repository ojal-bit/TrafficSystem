const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());

// serve frontend
app.use(express.static(path.join(__dirname, "public")));

// API
app.post("/check", (req, res) => {
  const { vehicleNumber, speed } = req.body;

  let overspeed = "NO";
  let fine = 0;

  if (speed > 80) {
    overspeed = "YES";
    fine = (speed - 80) * 10;
  }

  res.json({
    vehicleNumber,
    speed,
    overspeed,
    fine
  });
});

// IMPORTANT for Render
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running...");
});