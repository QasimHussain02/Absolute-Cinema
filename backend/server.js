const express = require("express");

const app = express();

const cors = require("cors");

app.use(cors());

app.use(express.json());

app.get("/test-backend", (req, res) => {
  res.json({
    message: "Backend working successfully",
  });
});

app.listen(5000, () => {
  console.log("connected");
});
