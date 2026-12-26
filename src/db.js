import { MongoClient } from "mongodb";

const MONGODB_URI =
  "mongodb+srv://rahuljatparv_db_user:X7RBU1F5XQ6YdIxo@cluster0.dkbvezh.mongodb.net";

const client = new MongoClient(MONGODB_URI);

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
