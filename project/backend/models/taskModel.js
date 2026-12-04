import pool from '../db/pool.js';



async function getTasks(userId) {
  try {
    const result = await pool.query(
      'SELECT * FROM tasks WHERE user_id = $1 ORDER BY id',
      [userId]
    );
    return result.rows;
  } catch (error) {
    console.error('Database error:', error.message);
    throw new Error(`Database error: ${error.message}`, { cause: error });
  }
}

async function getTaskById(id, userId) {
  try {
    const result = await pool.query(
      'SELECT * FROM tasks WHERE id = $1 AND user_id = $2',
      [id, userId]
    );
    return result.rows[0] || null;
  } catch (error) {
    console.error('Database error:', error.message);
    throw new Error(`Database error: ${error.message}`, { cause: error });
  }
}

async function createTask(task, userId) {
  try {
    const result = await pool.query(
      'INSERT INTO tasks (title, description, completed, user_id) VALUES ($1, $2, $3, $4) RETURNING *',
      [task.title, task.description, task.completed, userId]
    );
    return result.rows[0];
  } catch (error) {
    console.error('Database error:', error.message);
    throw new Error(`Database error: ${error.message}`, { cause: error });
  }
}

async function updateTask(id, task, userId) {
  try {
    const result = await pool.query(
      'UPDATE tasks SET title = $1, description = $2, completed = $3 WHERE id = $4 AND user_id = $5 RETURNING *',
      [task.title, task.description, task.completed, id, userId]
    );
    return result.rows[0] || null;
  } catch (error) {
    console.error('Database error:', error.message);
    throw new Error(`Database error: ${error.message}`, { cause: error });
  }
}

async function deleteTask(id, userId) {
  try {
    const result = await pool.query(
      'DELETE FROM tasks WHERE id = $1 AND user_id = $2',
      [id, userId]
    );
    return result.rowCount > 0;
  } catch (error) {
    console.error('Database error:', error.message);
    throw new Error(`Database error: ${error.message}`, { cause: error });
  }
}

export default { getTasks, getTaskById, createTask, updateTask, deleteTask };