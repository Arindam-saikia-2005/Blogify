
import mongoose from "mongoose";

const mongoDB_URL = process.env.MONGODB_URI || "";

type ConnectionObject = {
    isConnectd?:number;
}

const connection :ConnectionObject = {}

export async function dbConnect () {
    if(connection.isConnectd) {
        console.log("Already connected to db")
    }
    try {
        const db = await mongoose.connect(mongoDB_URL)
        connection.isConnectd = db.connections[0].readyState;
        console.log("MongoDb connected successfully")
    } catch (error:any) {
        console.error("Database connection Error",error.message)
        process.exit(1)
    }
 }



