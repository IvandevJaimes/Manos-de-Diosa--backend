import { db } from "../database/db.js";

export const saveResetCode = async (userId, resetCode = null, minutes = null) => {
  let expires = null;
  if (minutes !== null){
    expires = new Date(Date.now() + minutes * 60 * 1000);
  };
  const query = `
    UPDATE users 
    SET reset_code = ?, reset_code_expires = ?
    WHERE id = ?
  `;
  await db.execute(query, [resetCode, expires, userId]);
  return { resetCode, expires };
};
