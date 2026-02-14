import express from "express"
import dotenv from "dotenv"
import connectDB from "./src/config/db.js";
import userRouter from "./src/routes/user.routes.js";
import expenseRouter from "./src/routes/expense.routes.js";
import cookieParser from "cookie-parser";
import cors from "cors"

dotenv.config()
const app=express();
app.use(cookieParser());
const PORT=process.env.PORT;
app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173", 
  credentials: true
}));

app.use("/api/auth",userRouter)
app.use("/api/expense",expenseRouter)

app.listen(process.env.PORT,()=>{
    connectDB()
    console.log(`Server is Live ${PORT}`)
})