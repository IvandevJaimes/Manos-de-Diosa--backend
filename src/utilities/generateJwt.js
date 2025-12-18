import jwt from "jsonwebtoken";

export const generateToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "2d" });
};

export const adminToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET_ADMIN, { expiresIn: "30d" });
}
