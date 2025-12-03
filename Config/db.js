import mongoose from "mongoose";

export const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/sahkarsanchar");
    } catch (err) {
        console.log(err);
        process.exit(1);
    }
}