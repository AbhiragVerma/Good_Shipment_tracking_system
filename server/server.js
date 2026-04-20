const express = require("express");
const { exec } = require("child_process");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/track/:id", (req, res) => {
  const id = req.params.id;

  exec(`../backend-c/tracker ${id}`, (err, stdout) => {
    if (err) return res.send("Error");

    res.send(stdout);
  });
});

app.listen(3000, () => console.log("Server running"));