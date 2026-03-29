const express = require("express");
const app = express();

app.use(express.json());
const API_KEY = process.env.API_KEY;
// ---- CONFIG ----
let currentWorld = "LOCKEFREE";

// ---- MIDDLEWARE (protect all routes) ----
app.use((req, res, next) => {
    const key = req.headers["x-api-key"];

    if (key !== API_KEY) {
        return res.status(403).json({ error: "forbidden" });
    }

    next();
});

// ---- ROUTES ----
app.get("/", (req, res) => {
    res.send("OK");
});

// get world
app.post("/get-world", (req, res) => {
    res.json({ world: currentWorld });
});

// set world (so you can control it remotely)
app.post("/set-world", (req, res) => {
    const { world } = req.body;

    if (!world) {
        return res.status(400).json({ error: "missing world" });
    }

    currentWorld = world.toUpperCase();

    res.json({ success: true, world: currentWorld });
});

// ---- START ----
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});