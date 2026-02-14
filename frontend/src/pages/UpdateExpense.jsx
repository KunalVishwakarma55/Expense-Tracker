import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { serverUrl } from "../App";
import { useDispatch } from "react-redux";
import { setExpenses } from "../store/userSlicer";

function UpdateExpense() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch=useDispatch()
  const [expense, setExpense] = useState({ title: "", amount: "", date: "", description: "" });

  useEffect(() => {
    const fetchExpense = async () => {
      try {
        const res = await axios.get(`${serverUrl}/api/expense/${id}`, { withCredentials: true });
        setExpense(res.data);
      } catch (err) {
        console.error("Failed to fetch expense:", err);
      }
    };
    fetchExpense();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${serverUrl}/api/expense/${id}`,expense, { withCredentials: true });
        const res = await axios.get(`${serverUrl}/api/expense`, { withCredentials: true });
        dispatch(setExpenses(res.data));
        navigate("/expenseList");
    } catch (err) {
      console.error("Failed to update expense:", err);
    }
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleUpdate}
        className="bg-white p-6 rounded-xl shadow-md w-[90%] lg:w-[50%] flex flex-col gap-4"
      >
        <h1 className="text-xl font-bold">Update Expense</h1>
        <input
          type="text"
          value={expense.title}
          onChange={(e) => setExpense({ ...expense, title: e.target.value })}
          className="border rounded p-2"
          placeholder="Title"
        />
        <input
          type="number"
          value={expense.amount}
          onChange={(e) => setExpense({ ...expense, amount: e.target.value })}
          className="border rounded p-2"
          placeholder="Amount"
        />
        <input
          type="date"
          value={expense.date}
          onChange={(e) => setExpense({ ...expense, date: e.target.value })}
          className="border rounded p-2"
        />
        <textarea
          value={expense.description}
          onChange={(e) => setExpense({ ...expense, description: e.target.value })}
          className="border rounded p-2"
          placeholder="Description"
        />
        <button type="submit" className="bg-blue-600 text-white rounded p-2 hover:bg-blue-700">
          Update
        </button>
      </form>
    </div>
  );
}

export default UpdateExpense;