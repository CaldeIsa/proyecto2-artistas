
import express from "express";
import cors from "cors";
import session from "express-session";
import MongoStore from "connect-mongo";
import dotenv from "dotenv";
dotenv.config();
export function makeApp(){
  const app = express();
  app.use(express.json());
  const origins = (process.env.CORS_ORIGINS || "").split(",").map(s=>s.trim()).filter(Boolean);
  app.use(cors({ origin: origins.length? origins : true, credentials: true }));
  const store = MongoStore.create({
    mongoUrl: process.env.MONGODB_URI,
    dbName: process.env.MONGODB_DBNAME || "bookstore",
    collectionName: "sessions"
  });
  app.use(session({
    secret: process.env.SESSION_SECRET || "dev_session_secret",
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly:true, sameSite:"lax", secure:false, maxAge: 1000*60*60*24 },
    store
  }));
  return app;
}
