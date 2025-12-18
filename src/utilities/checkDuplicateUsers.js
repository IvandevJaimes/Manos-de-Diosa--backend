import { db } from "../database/db.js";

export const checkDuplicateParams = async (email, username, id = null) => {
  const errors = [];
  const normalizedEmail = email?.trim().toLowerCase();
  const normalizedUsername = username?.trim();

  try {
    let emailExists = false;
    let usernameExists = false;

    if (normalizedEmail) {
      const [rows] = await db.query(
        id
          ? "SELECT 1 FROM users WHERE email = ? AND id != ? LIMIT 1"
          : "SELECT 1 FROM users WHERE email = ? LIMIT 1",
        id ? [normalizedEmail, id] : [normalizedEmail]
      );
      emailExists = Array.isArray(rows) ? rows.length > 0 : !!rows;
    }

    if (normalizedUsername) {
      const [rows] = await db.query(
        id
          ? "SELECT 1 FROM users WHERE username = ? AND id != ? LIMIT 1"
          : "SELECT 1 FROM users WHERE username = ? LIMIT 1",
        id ? [normalizedUsername, id] : [normalizedUsername]
      );
      usernameExists = Array.isArray(rows) ? rows.length > 0 : !!rows;
    }

    if (emailExists) errors.push("Ya hay una cuenta registrada con este correo.");
    if (usernameExists) errors.push("El nombre de usuario ya está en uso.");

    return errors;
  } catch (err) {

    throw err;
  }
};
