
import { getChannel, QUEUE } from "./_shared/rabbit.js";
export async function handler(event){
  if(event.httpMethod !== "POST") return { statusCode: 405, body: "Method Not Allowed" };
  try{
    const ch = await getChannel();
    const body = JSON.parse(event.body || "{}");
    if(!body.entity || !body.action) return { statusCode: 400, body: JSON.stringify({ message:"Missing entity/action" }) };
    ch.sendToQueue(QUEUE, Buffer.from(JSON.stringify({ ...body, ts: Date.now() })), { persistent: true });
    return { statusCode: 200, body: JSON.stringify({ queued: true }) };
  }catch(e){
    return { statusCode: 500, body: JSON.stringify({ error: e.message }) };
  }
}
