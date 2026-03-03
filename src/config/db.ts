import mongoose from "mongoose";
import { env } from "./env";

export const connectDB = async () => {
  try {
    console.log("Connecting to:", env.MONGO_URI);

    await mongoose.connect(env.MONGO_URI);

    console.log("MongoDB Connected Successfully");
  } catch (error: any) {
    console.error("Connection Error Details:");
    console.error(error.message);
    process.exit(1);
  }
};