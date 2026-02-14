import express from "express";
import {
  getExpenses,
  getExpenseById,
  addExpense,
  updateExpense,
  deleteExpense,
} from "../controllers/expense.controller.js";
import { isAuth } from "../middleware/isAuth.js";

const router = express.Router();

// Protected expense routes
router.get("/", isAuth, getExpenses);        
router.get("/:id", isAuth, getExpenseById);  
router.post("/", isAuth, addExpense);       
router.put("/:id", isAuth, updateExpense);   
router.delete("/:id", isAuth, deleteExpense);

export default router;