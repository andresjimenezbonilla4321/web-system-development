import pool from '../db/pool.js';

async function getUserByUsername(username) {
  try {
    const result = await pool.query('SELECT * FROM users WHERE username = $1', [username]);
    return result.rows[0] || null;
  } catch (error) {
    console.error('Database error:', error.message);
    throw new Error(`Database error: ${error.message}`, { cause: error });
  }
}

async function createUser(user) {
  try {
    // The password hash is never returned
    const result = await pool.query(
      'INSERT INTO users (username, password) VALUES ($1, $2) RETURNING id, username, created_at',
      [user.username, user.password]
    );
    return result.rows[0];
  } catch (error) {
    console.error('Database error:', error.message);
    throw new Error(`Database error: ${error.message}`, { cause: error });
  }
}

export default { getUserByUsername, createUser };