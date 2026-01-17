const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');
const { exec } = require('child_process');

const app = express();
const PORT = 9999;
const DB_PATH = path.join(__dirname, 'database.sqlite');

app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));
app.use(express.static(__dirname));

// Initialize Database
const db = new sqlite3.Database(DB_PATH, (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
    } else {
        console.log('Connected to SQLite database.');
        initDb();
    }
});

function initDb() {
    db.serialize(() => {
        // Table for global settings (like profile list)
        db.run(`CREATE TABLE IF NOT EXISTS global_settings (
            key TEXT PRIMARY KEY,
            value TEXT
        )`);

        // Table for ledger data per profile
        db.run(`CREATE TABLE IF NOT EXISTS profile_data (
            profile_id TEXT PRIMARY KEY,
            data TEXT
        )`);
    });
}

// API Endpoints

// Get global state
app.get('/api/global', (req, res) => {
    db.get('SELECT value FROM global_settings WHERE key = "globalState"', (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(row ? JSON.parse(row.value) : null);
    });
});

// Save global state
app.post('/api/global', (req, res) => {
    const value = JSON.stringify(req.body);
    db.run('INSERT OR REPLACE INTO global_settings (key, value) VALUES ("globalState", ?)', [value], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true });
    });
});

// Get profile data
app.get('/api/profile/:id', (req, res) => {
    db.get('SELECT data FROM profile_data WHERE profile_id = ?', [req.params.id], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(row ? JSON.parse(row.data) : null);
    });
});

// Save profile data
app.post('/api/profile/:id', (req, res) => {
    const data = JSON.stringify(req.body);
    db.run('INSERT OR REPLACE INTO profile_data (profile_id, data) VALUES (?, ?)', [req.params.id, data], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true });
    });
});

// Delete profile data
app.delete('/api/profile/:id', (req, res) => {
    db.run('DELETE FROM profile_data WHERE profile_id = ?', [req.params.id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true });
    });
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
    // Auto open browser for Windows
    exec(`start http://localhost:${PORT}`);
});
