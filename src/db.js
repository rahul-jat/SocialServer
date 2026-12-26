import { MongoClient } from "mongodb";
import Process from "node:process";

const client = new MongoClient(Process.env.MONGODB_URI);

async function connectDb() {
  try {
    // Connect to db
    await client.connect();

    const db = client.db("sample_mflix");
    const collection = db.collection("users");

    const users = await collection.find({}).toArray();
    console.log(users);
  } catch (error) {
    console.error("err ", error);
  } finally {
    client.close();
  }
}

connectDb();
