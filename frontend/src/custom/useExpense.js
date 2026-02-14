import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { serverUrl } from "../App";
import { setExpenses } from "../store/userSlicer"; // using user slice

const useExpenses = () => {
  const dispatch = useDispatch();
  const { expenses } = useSelector((state) => state.user);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${serverUrl}/api/expense`, {
          withCredentials: true,
        });
        dispatch(setExpenses(res.data)); // ✅ store in Redux
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to fetch expenses");
        setLoading(false);
      }
    };

    fetchExpenses();
  }, [dispatch]);

  return { expenses, loading, error };
};

export default useExpenses;