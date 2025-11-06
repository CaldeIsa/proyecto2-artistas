
import { getChannel, QUEUE } from "./_shared/rabbit.js";
import { getDb, ObjectId } from "./_shared/db.js";

async function applyOne(msgObj, db){
  const { entity, action, payload } = msgObj;
  const col = db.collection(entity);
  if(action === "add"){
    await col.insertOne({ ...payload, createdAt: new Date() });
  }else if(action === "update"){
    const { _id, ...rest } = payload;
    await col.updateOne({ _id: new ObjectId(_id) }, { $set: rest });
  }else if(action === "delete"){
    await col.deleteOne({ _id: new ObjectId(payload._id) });
  }
}

export async function handler(event){
  if (event.httpMethod !== "POST") return { statusCode: 405, body: "Method Not Allowed" };
  const max = Number(new URLSearchParams(event.body || "").get("max") || 50);
  try{
    const ch = await getChannel();
    const db = await getDb();
    let processed = 0;
    for(let i=0;i<max;i++){
      const msg = await ch.get(QUEUE, { noAck:false });
      if(!msg) break;
      try{
        const obj = JSON.parse(msg.content.toString());
        await applyOne(obj, db);
        ch.ack(msg);
        processed++;
      }catch(e){
        ch.nack(msg, false, false);
      }
    }
    return { statusCode: 200, body: JSON.stringify({ processed }) };
  }catch(e){
    return { statusCode: 500, body: JSON.stringify({ error: e.message }) };
  }
}
