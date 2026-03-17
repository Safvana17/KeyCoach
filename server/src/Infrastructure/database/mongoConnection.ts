import mongoose from "mongoose";
import { env } from "../../shared/config/env";


export const connectDB = async () =>{
    await mongoose.connect(env.MONGO_URI)
    console.log('database connected')
}