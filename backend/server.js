const express = require("express");
const cors = require("cors");
const { computeSQIEngine } = require("./sqiEngine");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/compute-sqi", (req, res) => {
    const output = computeSQIEngine(req.body);
    res.json(output);
});

app.listen(3000, () => console.log("Server running"));
