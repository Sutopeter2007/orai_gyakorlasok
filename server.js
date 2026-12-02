const express = require("express");
const mysql = require("mysql2/promise");

const app = express();

app.use(express.json());

const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "",
    database: "naprendszer",
    port: 3307
});

app.get("/api/bolygok", async (req, res) => {
    try {
        const [eredmeny] = await db.query(`
            SELECT 
                bolygok.*,
                bolygo_tipusok.tipus_neve
            FROM bolygok
            INNER JOIN bolygo_tipusok
            ON bolygok.tipus_id = bolygo_tipusok.tipus_id
        `);

        res.status(200).json(eredmeny
        
        );

    } catch (error) {
        res.status(500).json({ hiba: error.message });
    }
});
app.listen(3000, () => {
    console.log("Szerver fut a 3000-es porton!");
});
