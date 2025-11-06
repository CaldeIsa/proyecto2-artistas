
import serverless from "serverless-http";
import express from "express";
import { makeApp } from "./_shared/express-factory.js";
import { getDb, ObjectId } from "./_shared/db.js";
const app = makeApp();
const router = express.Router();

// Museums
router.get("/api/museums", async (req,res)=>{
  const db = await getDb();
  const docs = await db.collection("museum").find({}).sort({ name:1 }).toArray();
  res.json(docs.map(d=>({ ...d, _id:String(d._id) })));
});

// Painters
router.get("/api/painters", async (req,res)=>{
  const db = await getDb();
  const docs = await db.collection("painter").find({}).sort({ name:1 }).toArray();
  res.json(docs.map(d=>({ ...d, _id:String(d._id) })));
});

// Paintings (with populated museum/painter)
router.get("/api/paintings", async (req,res)=>{
  const db = await getDb();
  const docs = await db.collection("painting").find({}).sort({ year:1 }).toArray();
  const mIds = [...new Set(docs.map(d=>d.museumId).filter(Boolean))];
  const pIds = [...new Set(docs.map(d=>d.painterId).filter(Boolean))];
  const museums = await db.collection("museum").find({ _id: { $in: mIds.map(id=> new ObjectId(id)) } }).toArray();
  const painters = await db.collection("painter").find({ _id: { $in: pIds.map(id=> new ObjectId(id)) } }).toArray();
  const mMap = new Map(museums.map(m=>[String(m._id),{ _id:String(m._id), name:m.name, year:m.year, location:m.location }]));
  const pMap = new Map(painters.map(p=>[String(p._id),{ _id:String(p._id), name:p.name, birthYear:p.birthYear, nationality:p.nationality }]));
  const out = docs.map(d => ({ ...d, _id:String(d._id), museum: d.museumId? mMap.get(String(d.museumId)):null, painter: d.painterId? pMap.get(String(d.painterId)):null }));
  res.json(out);
});

app.use("/.netlify/functions/queries", router);
export const handler = serverless(app);
