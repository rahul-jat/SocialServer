import Process from "node:process";
import mongoose from "mongoose";

export async function connectDatabase() {
  try {
    // Connect to mongodb database
    console.log("Connecting Database .... ");
    await mongoose.connect(
      Process.env.MONGODB_URI + "/" + Process.env.DATABASE_NAME,
    );
  } catch (error) {
    console.error("DB connection ", error);
  }
}
