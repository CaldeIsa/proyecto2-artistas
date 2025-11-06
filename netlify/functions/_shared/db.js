
import { MongoClient, ObjectId } from "mongodb";
import dotenv from "dotenv";
dotenv.config();
let client, db;
export async function getDb(){
  if(!client){
    const uri = process.env.MONGODB_URI;
    if(!uri) throw new Error("MONGODB_URI not set");
    client = new MongoClient(uri);
    await client.connect();
    db = client.db(process.env.MONGODB_DBNAME || "bookstore");
  }
  return db;
}
export { ObjectId };
