const express = require("express");
const cors = require("cors");
const path = require("path");
const db = require("./database");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.post("/profile", (req, res) => {
    const { name, bio, skills, social } = req.body;

    db.run(
        "INSERT INTO profiles(name, bio, skills, social) VALUES (?, ?, ?, ?)",
        [name, bio, skills, social],
        function (err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            res.json({
                id: this.lastID,
                name,
                bio,
                skills,
                social
            });
        }
    );
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});