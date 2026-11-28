#! /usr/bin/env node
import pool from './pool.js';

const SQL = `
DROP TABLE IF EXISTS books;

CREATE TABLE books (
  id SERIAL PRIMARY KEY,
  title text NOT NULL,
  author text NOT NULL,
  year integer NOT NULL
);

INSERT INTO books (title, author, year)
VALUES
  ('Don Quijote de la Mancha', 'Miguel de Cervantes', 1605),
  ('Cien años de soledad', 'Gabriel García Márquez', 1967),
  ('1984', 'George Orwell', 1949);
`;

async function main() {
  console.log('seeding...');
  await pool.query(SQL);
  await pool.end();
  console.log('done');
}

main();
