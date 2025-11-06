
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
const JWT_SECRET = process.env.JWT_SECRET || "dev_secret";
export function signAccessToken(payload){
  return jwt.sign(payload, JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "15m" });
}
export function verifyAccessToken(token){
  return jwt.verify(token, JWT_SECRET);
}
