import mongoose from "mongoose";

export async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        console.log("✅ MongoDB Connected");
    } catch (error) {
        console.log("❌ MongoDB Connection Failed");
        console.log(error.message);

        process.exit(1);
    }
}