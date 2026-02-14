import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  userData: null,
  expenses:[],
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUserData: (state, action) => {
      state.userData = action.payload;
    },
    clearUserData: (state) => {
            state.userData = null;
            state.expenses = [];
    },
    setExpenses: (state, action) => {
      state.expenses = action.payload;
    },
    addExpense: (state, action) => {
      state.expenses.push(action.payload);
    },
    updateExpense: (state, action) => {
      const index = state.expenses.findIndex(exp => exp._id === action.payload._id);
      if (index !== -1) {
        state.expenses[index] = action.payload;
      }
    },
    deleteExpense: (state, action) => {
      state.expenses = state.expenses.filter(exp => exp._id !== action.payload);
    },
  },
});

export const { setUserData,clearUserData,setExpenses,addExpense,updateExpense,deleteExpense } = userSlice.actions;
export default userSlice.reducer;