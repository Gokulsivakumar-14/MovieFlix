const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Serve static frontend files
app.use(express.static(__dirname));

let pool;

async function initializeDatabase() {
  try {
    // 1. Create connection without DB to ensure DB exists
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: 'gokul@2006'
    });
    await connection.query('CREATE DATABASE IF NOT EXISTS movieflix');
    await connection.end();

    // 2. Create connection pool with database selected
    pool = mysql.createPool({
      host: 'localhost',
      user: 'root',
      password: 'gokul@2006',
      database: 'movieflix',
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });

    // 3. Create tables if not exists
    await pool.query(`
      CREATE TABLE IF NOT EXISTS user (
          id INT AUTO_INCREMENT PRIMARY KEY,
          name VARCHAR(100) NOT NULL UNIQUE,
          age INT NOT NULL,
          dob VARCHAR(20) NOT NULL,
          email VARCHAR(100) NOT NULL,
          password VARCHAR(100) NOT NULL
      )
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS saved_movie (
          id INT AUTO_INCREMENT PRIMARY KEY,
          user_id INT NOT NULL,
          movie_title VARCHAR(200) NOT NULL,
          FOREIGN KEY (user_id) REFERENCES user(id) ON DELETE CASCADE
      )
    `);

    console.log('Database initialized successfully');
  } catch (err) {
    console.error('Failed to initialize database:', err);
    process.exit(1);
  }
}

// REST API Endpoints

// Register
app.post('/api/register', async (req, res) => {
  const { name, age, dob, email, password } = req.body;
  
  if (!name || !age || !dob || !email || !password) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    // Check if username already exists
    const [existing] = await pool.query('SELECT id FROM user WHERE name = ?', [name]);
    if (existing.length > 0) {
      return res.status(400).json({ error: 'Username already exists' });
    }

    // Insert user
    const [result] = await pool.query(
      'INSERT INTO user (name, age, dob, email, password) VALUES (?, ?, ?, ?, ?)',
      [name, age, dob, email, password]
    );

    const newUser = {
      id: result.insertId,
      name,
      age,
      dob,
      email,
      password
    };

    res.status(201).json({ success: true, user: newUser });
  } catch (err) {
    console.error('Error during registration:', err);
    res.status(500).json({ error: 'Server error during registration' });
  }
});

// Login
app.post('/api/login', async (req, res) => {
  const { name, password } = req.body;

  if (!name || !password) {
    return res.status(400).json({ error: 'Name and Password are required' });
  }

  try {
    const [users] = await pool.query(
      'SELECT id, name, age, dob, email, password FROM user WHERE name = ? AND password = ?',
      [name, password]
    );

    if (users.length === 0) {
      return res.status(401).json({ error: 'Invalid name or password' });
    }

    const userObj = users[0];
    res.json({ success: true, user: userObj });
  } catch (err) {
    console.error('Error during login:', err);
    res.status(500).json({ error: 'Server error during login' });
  }
});

// Get saved movies for user
app.get('/api/users/:userId/saved-movies', async (req, res) => {
  const userId = req.params.userId;

  try {
    const [saved] = await pool.query(
      'SELECT movie_title FROM saved_movie WHERE user_id = ?',
      [userId]
    );

    res.json({ success: true, savedMovies: saved.map(row => row.movie_title) });
  } catch (err) {
    console.error('Error fetching saved movies:', err);
    res.status(500).json({ error: 'Server error fetching saved movies' });
  }
});

// Save movie
app.post('/api/users/:userId/saved-movies', async (req, res) => {
  const userId = req.params.userId;
  const { movie_title } = req.body;

  if (!movie_title) {
    return res.status(400).json({ error: 'Movie title is required' });
  }

  try {
    // Check if already saved
    const [existing] = await pool.query(
      'SELECT id FROM saved_movie WHERE user_id = ? AND movie_title = ?',
      [userId, movie_title]
    );

    if (existing.length > 0) {
      return res.status(400).json({ error: 'Movie already saved' });
    }

    await pool.query(
      'INSERT INTO saved_movie (user_id, movie_title) VALUES (?, ?)',
      [userId, movie_title]
    );

    res.json({ success: true });
  } catch (err) {
    console.error('Error saving movie:', err);
    res.status(500).json({ error: 'Server error saving movie' });
  }
});

// Delete saved movie
app.delete('/api/users/:userId/saved-movies/:movieTitle', async (req, res) => {
  const userId = req.params.userId;
  const movieTitle = req.params.movieTitle;

  try {
    const [result] = await pool.query(
      'DELETE FROM saved_movie WHERE user_id = ? AND movie_title = ?',
      [userId, movieTitle]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Saved movie not found' });
    }

    res.json({ success: true });
  } catch (err) {
    console.error('Error deleting saved movie:', err);
    res.status(500).json({ error: 'Server error deleting saved movie' });
  }
});

// Fallback to index.html for UI SPA routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Start initialization and server
initializeDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
});
