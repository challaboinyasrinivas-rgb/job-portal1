const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const app = express();

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));

// Database Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      // Your MySQL username
    password: 'vasu143',      // Your MySQL password
    database: 'job_portal'
});

db.connect((err) => {
    if (err) throw err;
    console.log('Connected to MySQL Database!');
});

// ROUTE: Get all jobs
app.get('/', (req, res) => {
    const sql = 'SELECT * FROM jobs ORDER BY created_at DESC';
    db.query(sql, (err, results) => {
        if (err) throw err;
        res.render('index', { jobs: results });
    });
});

// ROUTE: Show "Post a Job" Form
app.get('/post-job', (req, res) => {
    res.render('post-job');
});

// ROUTE: Handle Job Submission
app.post('/post-job', (req, res) => {
    const { title, company, location, salary, description } = req.body;
    const sql = 'INSERT INTO jobs (title, company, location, salary, description) VALUES (?, ?, ?, ?, ?)';
    db.query(sql, [title, company, location, salary, description], (err) => {
        if (err) throw err;
        res.redirect('/');
    });
});

app.listen(3000, () => console.log('Server started on http://localhost:3000'));