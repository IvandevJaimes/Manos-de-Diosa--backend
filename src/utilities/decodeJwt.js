import jwt from "jsonwebtoken";

export const decodeJwt = (token) => {
  if (!token) return null;
  
  try {
    const raw = token.startsWith("Bearer ") ? token.slice(7) : token;
    const decoded = jwt.decode(raw);
    return decoded || null;
  } catch {
    return null;
  }
};

export default decodeJwt;
