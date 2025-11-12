const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const app = express();
const port = 3000; // Choose your desired port

// MySQL connection configuration
const db = mysql.createConnection({
    host: 'localhost',
    user: 'your_db_user',
    password: 'your_db_password',
    database: 'akirakaapartment' // Your database name
});

// Connect to MySQL
db.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        return;
    }
    console.log('Connected to MySQL!');
});

// Middleware
app.use(bodyParser.json());
app.use(express.static('public')); // Serve static files from 'public' directory

// API Endpoints (examples)
app.post('/signup', (req, res) => {
    const { fullName, email, mobile, apartment, password } = req.body;
    // Validate input data
    // ...
    // Insert user data into database
    const query = `INSERT INTO users (fullName, email, mobile, apartment, password) VALUES (?, ?, ?, ?, ?)`;
    db.query(query, [fullName, email, mobile, apartment, password], (err, result) => {
        if (err) {
            console.error('Error registering user:', err);
            res.status(500).json({ error: 'Failed to register user' });
            return;
        }
        res.status(201).json({ message: 'User registered successfully' });
    });
});

app.post('/login', (req, res) => {
    const { username, password } = req.body;
    // Validate input data
    // ...
    // Query database to check user credentials
    const query = `SELECT * FROM users WHERE username = ? AND password = ?`;
    db.query(query, [username, password], (err, result) => {
        if (err) {
            console.error('Error logging in:', err);
            res.status(500).json({ error: 'Failed to login' });
            return;
        }
        if (result.length === 1) {
            // Successful login
            res.status(200).json({ message: 'Login successful' });
        } else {
            // Invalid credentials
            res.status(401).json({ error: 'Invalid credentials' });
        }
    });
});

// ... (other API endpoints for maintenance data)

// Start the server
app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});

const express = require('express');
const path = require('path');


app.use(express.static(path.join(__dirname, 'public')));

// ... your other routes and server logic ...