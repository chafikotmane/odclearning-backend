const express = require("express");
const cors = require("cors");

const tutorialRoutes = require("./routes/tutorial.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API ODC Learning OK ✅");
});

// ✅ mount routes
app.use("/api/tutorials", tutorialRoutes);

module.exports = app;
