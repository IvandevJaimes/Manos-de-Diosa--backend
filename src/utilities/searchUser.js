import { db } from "../database/db.js";

export const searchUser = async (id) => {
  try {
    const [rows] = await db.query("SELECT * FROM users WHERE id = ?", [id]);
    return rows; 
  } catch (err) {
    throw err;
  }
};

export const searchUserByCredentials = async (identifier) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM users WHERE email = ? OR username = ?",
      [identifier, identifier]
    );
    return rows;
  } catch (err) {
    throw err;
  }
};
