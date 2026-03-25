require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// MySQL Database Connection
const db = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost', 
    user: process.env.DB_USER || 'root', // Default: root
    password: process.env.DB_PASSWORD || '', // Default: empty password
    database: process.env.DB_NAME || 'SolarPowerDB' // Default DB name
});

// Connect to MySQL
db.connect(err => {
    if (err) {
        console.error('Database connection failed:', err);
        process.exit(1); // if DB fails
    } else {
        console.log('Connected to MySQL Database');
    }
});

app.get('/api/solar-data', (req, res) => {
    db.query('SELECT * FROM generations05_data', (err, result) => {
        if (err) {
            console.error(' Error fetching data:', err);
            return res.status(500).json({ error: 'Database query failed' });
        }
        res.json(result);
    });
});

app.get('/api/solar-data/temp/:temp', (req, res) => {
    const sql = 'SELECT * FROM generations05_data WHERE module_temp = ?';
    db.query(sql, [req.params.temp], (err, result) => {
        if (err) {
            console.error(' Error fetching data:', err);
            return res.status(500).json({ error: 'Database query failed' });
        }
        res.json(result.length > 0 ? result : { error: 'No data found' });
    });
});



app.post('/api/predict-power', (req, res) => {
    const { moduleTemp, ambTemp, windSpeed, irradiance, dcCurrent } = req.body;

    if (!moduleTemp || !ambTemp || !windSpeed || !irradiance || !dcCurrent) {
        return res.status(400).json({ error: "Missing input fields" });
    }

    const predictedPower = (irradiance * dcCurrent * 0.85).toFixed(2);

    res.json({ power: predictedPower });
});

// Start the Server
const PORT = process.env.PORT || 5000; // ✅
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
