import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { setUserData } from "../store/userSlicer";

const useCurrentUser = () => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.user);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const result = await axios.get("http://localhost:5000/api/auth/getcurrentuser", {
          withCredentials: true, // important for cookies
        });
        dispatch(setUserData(result.data));
      } catch (err) {
        console.error("Failed to fetch user:", err.response?.data?.message || err.message);
      }
    };

    fetchUser();
  }, [dispatch]);

  return { userData };
};

export default useCurrentUser;