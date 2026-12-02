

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

app.get("/termekek", async (req, res) => {
    try {
        const [eredmeny] = await db.query(`
            SELECT 
                termekek.id,
                termekek.nev,
                termekek.ar,
                termekek.keszlet,
                termekek.elerheto,
                kategoriak.nev AS kategoria_nev
            FROM termekek
            INNER JOIN kategoriak
            ON termekek.kategoria_id = kategoriak.id
            ORDER BY termekek.ar ASC
        `);

        res.json(eredmeny);
    } catch (error) {
        res.status(500).json({ hiba: error.message });
    }
});


app.listen(3000, () => {
    console.log("Szerver fut a 3000-es porton!");
});  