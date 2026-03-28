const express = require('express');
const cors = require('cors');
const mysql = require('mysql');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // default for XAMPP
  database: 'grocery_shop'
});

db.connect(err => {
  if (err) throw err;
  console.log('DB connected!');
});

app.post('/api/register', (req, res) => {
  const { name, email, password } = req.body;
  db.query('INSERT INTO users (name, email, password) VALUES (?, ?, ?)', [name, email, password], (err) => {
    if (err) return res.status(500).send("User already exists");
    res.send("User registered successfully");
  });
});

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  db.query('SELECT * FROM users WHERE email = ? AND password = ?', [email, password], (err, result) => {
    if (result.length > 0) res.send("Login successful");
    else res.status(401).send("Invalid credentials");
  });
});

app.get('/api/catalogue', (req, res) => {
  db.query('SELECT * FROM products', (err, result) => {
    res.send(result);
  });
});

app.listen(5000, () => console.log('Server running on port 5000'));
