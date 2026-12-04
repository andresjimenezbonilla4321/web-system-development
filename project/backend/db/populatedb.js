#! /usr/bin/env node
import bcrypt from 'bcrypt';
import pool from './pool.js';

const SQL = `
DROP TABLE IF EXISTS tasks;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username varchar(255) NOT NULL UNIQUE,
  password varchar(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tasks (
  id SERIAL PRIMARY KEY,
  title varchar(255) NOT NULL,
  description text NOT NULL DEFAULT '',
  completed boolean NOT NULL DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE
);
`;

async function main() {
  console.log('seeding...');
  await pool.query(SQL);

  // Demo user -> username: lucia_caminos / password: Sevilla2026
  const saltRounds = 10;
  const passwordHash = await bcrypt.hash('Sevilla2026', saltRounds);
  const result = await pool.query(
    'INSERT INTO users (username, password) VALUES ($1, $2) RETURNING id',
    ['lucia_caminos', passwordHash]
  );
  const userId = result.rows[0].id;

  await pool.query(
    `INSERT INTO tasks (title, description, completed, user_id)
     VALUES
       ($1, $2, false, $5),
       ($3, $4, true, $5)`,
    [
      'Review decision trees notebook',
      'Go over the Machine Learning challenges before the exam',
      'Renew gym membership',
      'Pay the monthly fee before the 10th',
      userId,
    ]
  );

  await pool.end();
  console.log('done');
}

main();