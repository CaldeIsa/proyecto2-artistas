
import serverless from "serverless-http";
import bcrypt from "bcryptjs";
import { makeApp } from "./_shared/express-factory.js";
import { getDb } from "./_shared/db.js";
import { signAccessToken } from "./_shared/auth.js";
import express from "express";
const app = makeApp();
const router = express.Router();

router.post("/auth/register", async (req,res)=>{
  const { username, password } = req.body || {};
  if(!username || !password) return res.status(400).json({ message:"username and password are required" });
  const db = await getDb();
  const users = db.collection("users");
  const exists = await users.findOne({ username });
  if(exists) return res.status(409).json({ message:"User already exists" });
  const hash = await bcrypt.hash(password,10);
  await users.insertOne({ username, password: hash, createdAt: new Date() });
  res.json({ message:"registered" });
});

router.post("/auth/login", async (req,res)=>{
  const { username, password } = req.body || {};
  const db = await getDb();
  const users = db.collection("users");
  const u = await users.findOne({ username });
  if(!u) return res.status(401).json({ message:"invalid credentials" });
  const ok = await bcrypt.compare(password, u.password);
  if(!ok) return res.status(401).json({ message:"invalid credentials" });
  req.session.user = { id: String(u._id), username: u.username };
  const token = signAccessToken({ sub: String(u._id), username: u.username });
  res.json({ token, user: { id: String(u._id), username: u.username } });
});

router.get("/auth/me",(req,res)=>{
  if(!req.session.user) return res.status(401).json({ message:"not authenticated" });
  res.json({ user: req.session.user });
});

router.post("/auth/logout",(req,res)=>{
  req.session.destroy(()=> res.json({ message:"logged out" }));
});

app.use("/.netlify/functions/auth", router);
export const handler = serverless(app);
