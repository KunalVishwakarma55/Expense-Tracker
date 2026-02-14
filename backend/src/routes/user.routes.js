import express from "express"
import { getCurrentUser, signin, signout, signup } from "../controllers/user.controller.js"
import { isAuth } from "../middleware/isAuth.js"
const userRouter=express.Router()
userRouter.post("/signup",signup)
userRouter.post("/signin",signin)
userRouter.get("/signout",signout)
userRouter.get("/getcurrentuser",isAuth,getCurrentUser)
export default userRouter