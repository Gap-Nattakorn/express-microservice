import { pool } from "../../db/pool.js";

function mapUser(row) {
  return {
    id: row.id,
    email: row.email,
    name: row.name,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

export async function findAllUsers() {
  const result = await pool.query(
    "SELECT id, email, name, created_at, updated_at FROM users ORDER BY created_at DESC"
  );

  return result.rows.map(mapUser);
}

export async function findUserById(id) {
  const result = await pool.query(
    "SELECT id, email, name, created_at, updated_at FROM users WHERE id = $1",
    [id]
  );

  return result.rows[0] ? mapUser(result.rows[0]) : null;
}

export async function findUserByEmail(email) {
  const result = await pool.query(
    "SELECT id, email, name, created_at, updated_at FROM users WHERE email = $1",
    [email]
  );

  return result.rows[0] ? mapUser(result.rows[0]) : null;
}

export async function createUser({ email, name }) {
  const result = await pool.query(
    `INSERT INTO users (email, name)
     VALUES ($1, $2)
     RETURNING id, email, name, created_at, updated_at`,
    [email, name]
  );

  return mapUser(result.rows[0]);
}
