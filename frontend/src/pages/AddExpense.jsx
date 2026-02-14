import React, { useState } from "react";
import axios from "axios";
import { serverUrl } from "../App";
import { ClipLoader } from "react-spinners";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addExpense, setUserData } from "../store/userSlicer";
function AddExpense() {
  const [inputClicked, setInputClicked] = useState({
    title: false,
    amount: false,
    date: false,
    description: false,
  });
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const handleData = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await axios.post(
        `${serverUrl}/api/expense/`,
        { title, amount, date, description },
        { withCredentials: true },
      );
      dispatch(addExpense(result.data));
      console.log("Data send success:", result.data);
      setTitle("");
      setAmount("");
      setDate("");
      setDescription("")
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-screen bg-gradient-to-b from-black to-gray-900 flex flex-col justify-center items-center">
      <div className="w-[90%] lg:max-w-[60%] h-[600px] bg-white rounded-2xl flex items-center justify-center overflow-hidden border-2 border-[#1a1f23]">
        <div className="w-full lg:w-[50%] h-full bg-white flex flex-col items-center p-[10px] gap-[20px]">
          <div className="flex items-center gap-[10px] text-[20px] font-semibold mt-[40px]">
            <span>Add Task</span>
          </div>
          <div className="relative w-[90%]">
            <label
              htmlFor="title"
              className={`
      absolute left-[15px] bg-white px-1 text-gray-700 text-sm transition-all duration-200 pointer-events-none
      ${inputClicked.title || title ? "top-[-10px] text-xs" : "top-[12px]"}
    `}
            >
              Expense Name
            </label>

            {/* Input */}
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onFocus={() => setInputClicked({ ...inputClicked, title: true })}
              className="w-full h-[55px] rounded-2xl border-2 border-black px-4 outline-none focus:border-blue-500"
              required
            />
          </div>

          <div className="relative w-[90%]">
            {/* Label */}
            <label
              htmlFor="amount"
              className={`
      absolute left-[26px] bg-white px-2 py-1 text-gray-700 text-sm transition-all duration-200 pointer-events-none
      ${inputClicked.amount || amount ? "top-[-10px] text-xs" : "top-[12px]"}
    `}
            >
              Amount
            </label>

            {/* ₹ Icon */}
            <span className="absolute left-4 top-[50%] translate-y-[-50%] text-gray-600">
              ₹
            </span>

            {/* Input */}
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              onFocus={() => setInputClicked({ ...inputClicked, amount: true })}
              className="w-full h-[55px] rounded-2xl border-2 border-black pl-10 pr-4 outline-none focus:border-blue-500"
              required
            />
          </div>

          <div className="relative w-[90%]">
            {/* Label */}
            <label
              htmlFor="date"
              className={`
      absolute left-[15px] bg-white px-1 text-gray-700 text-xs
      top-[-10px]
    `}
            >
              Enter Date
            </label>

            {/* Date Input */}
            <input
              type="date"
              id="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full h-[55px] rounded-2xl border-2 border-black px-3 pr-10 outline-none focus:border-blue-500"
              required
            />
          </div>
          <div
            className="relative w-[90%]"
            onClick={() =>
              setInputClicked({ ...inputClicked, description: true })
            }
          >
            {/* Label */}
            <label
              htmlFor="description"
              className={`
      absolute left-[15px] bg-white px-1 text-gray-700 text-sm transition-all duration-200
      ${
        inputClicked.description || description
          ? "top-[-10px] text-xs"
          : "top-[12px]"
      }
    `}
            >
              Enter Description
            </label>

            {/* Textarea */}
            <textarea
              id="description"
              rows={5}
              className="w-full rounded-2xl border-2 border-black px-4 py-3 outline-none resize-none"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <button
            className="w-[70%] px-[20px] h-[50px] py-[10px] bg-black text-white font-semibold  cursor-pointer rounded-2xl mt-[30px]"
            onClick={handleData}
            disabled={loading}
          >
            {loading ? <ClipLoader size={30} color="white" /> : "Add Data"}
          </button>

          
        </div>
      </div>
    </div>
  );
}

export default AddExpense;
