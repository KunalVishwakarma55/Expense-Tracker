import mongoose from "mongoose";
import dotenv from "dotenv"

const connectDB=async()=>{
        try {
            await mongoose.connect(process.env.MONGOURI);
            console.log("DB Connected")
        } catch (error) {
            console.log(error)
        }
}

export default connectDB