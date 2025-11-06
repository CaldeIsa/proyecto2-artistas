
import amqplib from "amqplib";
import dotenv from "dotenv";
dotenv.config();
let conn, channel;
const QUEUE = "updates";
export async function getChannel(){
  if(!channel){
    const url = process.env.CLOUDAMQP_URL;
    if(!url) throw new Error("CLOUDAMQP_URL not set");
    conn = await amqplib.connect(url);
    channel = await conn.createChannel();
    await channel.assertQueue(QUEUE, { durable: true });
  }
  return channel;
}
export { QUEUE };
