import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import SignUp from "./pages/SignUp";
import SignIn from "./pages/SignIn";
import { useSelector } from "react-redux";
import Home from "./pages/Home";
import useCurrentUser from "./custom/getCurrentUser";
import AddExpense from "./pages/AddExpense";
import ExpenseList from "./pages/ExpenseList";
import useExpenses from "./custom/useExpense";
import UpdateExpense from "./pages/UpdateExpense"; 

export const serverUrl = "http://localhost:5000";

function App() {
  useCurrentUser();
  useExpenses();
  const { userData } = useSelector((state) => state.user);

  return (
    <Routes>
     
      <Route
        path="/signup"
        element={!userData ? <SignUp /> : <Navigate to="/" />}
      />
      <Route
        path="/signin"
        element={!userData ? <SignIn /> : <Navigate to="/" />}
      />
      <Route
        path="/"
        element={userData ? <Home /> : <Navigate to="/signin" />}
      />
      <Route
        path="/addexpense"
        element={userData ? <AddExpense /> : <Navigate to="/signin" />}
      />
      <Route
        path="/expenseList"
        element={userData ? <ExpenseList /> : <Navigate to="/signin" />}
      />
      <Route
        path="/update/:id"
        element={userData ? <UpdateExpense /> : <Navigate to="/signin" />}
      />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;