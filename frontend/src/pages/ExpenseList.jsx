import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function ExpenseList() {
  const { expenses } = useSelector((state) => state.user);
  const navigate = useNavigate();

  return (
    <div className="w-full min-h-screen bg-gray-100 flex flex-col items-center py-10">
      <h1 className="text-2xl font-bold mb-6">My Expenses</h1>

      {expenses && expenses.length > 0 ? (
        <div className="w-[90%] lg:w-[60%] grid gap-4">
          {expenses.map((exp) => (
            <div
              key={exp._id}
              className="bg-white shadow-md rounded-xl p-4 border border-gray-300 flex justify-between items-center"
            >
              <div>
                <h2 className="text-lg font-semibold">{exp.title}</h2>
                <p className="text-gray-600 text-sm">{exp.description}</p>
                <p className="text-gray-500 text-xs mt-1">
                  Date: {new Date(exp.date).toLocaleDateString()}
                </p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <p className="text-xl font-bold text-green-600">₹{exp.amount}</p>
                {/* ✅ Update Button */}
                <button
                  onClick={() => navigate(`/update/${exp._id}`)}
                  className="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition cursor-pointer"
                >
                  Update
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-600">No expenses found. Add one to get started!</p>
      )}
    </div>
  );
}

export default ExpenseList;