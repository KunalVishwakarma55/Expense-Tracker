import React from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { clearUserData } from "../store/userSlicer"; // ✅ import action
import axios from "axios";
import { serverUrl } from "../App";

function Home() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = async () => {
    try {
      // ✅ Call backend logout if you have one
      await axios.get(`${serverUrl}/api/auth/signout`, {}, { withCredentials: true });

      // ✅ Clear Redux state
      dispatch(clearUserData());

      // ✅ Redirect to signin
      navigate("/signin");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <div className="w-full h-screen bg-gradient-to-b from-black to-gray-900 flex flex-col justify-center items-center">
      <div className="w-[90%] lg:max-w-[60%] h-[600px] bg-white rounded-2xl flex items-center justify-center overflow-hidden border-2 border-[#1a1f23]">
        <div className="w-full lg:w-[50%] h-full bg-white flex flex-col items-center p-[10px] gap-[20px]">
          <div className="flex items-center gap-[10px] text-[20px] font-semibold mt-[40px]">
            <span>Welcome to Expense Tracker</span>
          </div>

          <div className="flex flex-col w-full h-screen items-center">
            <button
              className="w-[70%] px-[20px] h-[50px] py-[10px] bg-black text-white font-semibold cursor-pointer rounded-2xl mt-[30px]"
              onClick={() => navigate("/addexpense")}
            >
              Add Expense
            </button>

            <button
              className="w-[70%] px-[20px] h-[50px] py-[10px] bg-black text-white font-semibold cursor-pointer rounded-2xl mt-[30px]"
              onClick={() => navigate("/expenseList")}
            >
              Expense List
            </button>

            {/* ✅ Logout Button */}
            <button
              className="w-[70%] px-[20px] h-[50px] py-[10px] bg-red-600 text-white font-semibold cursor-pointer rounded-2xl mt-[30px] hover:bg-red-700 transition"
              onClick={handleLogout}
            >
              Logout
            </button>

            <div className="mt-6 w-full h-screen font-bold">
              <p>
                Track and Manage Your expense effectively. Use the Navigation links to add new
                expense or view expense history
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;