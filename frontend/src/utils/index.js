import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import axios from "axios";

export const isTokenExpired = (token) => {
  try {
    const decoded = jwtDecode(token);
    if (!decoded.exp) return true;
    const currentTime = Date.now() / 1000;
    return decoded.exp < currentTime;
  } catch (e) {
    return true;
  }
};

export const useTokenExpiryCheck = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      const token = localStorage.getItem("token");
      if (token && isTokenExpired(token)) {
        localStorage.removeItem("token");
        navigate("/login");
      }
    }, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, [navigate]);
};

export const useLogout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return handleLogout;
};

export const useLogoutWithVerify = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const apiToVerify = "http://localhost:5000/api/auth/verifyToken";
      const userToken = localStorage.getItem("token");

      if (!userToken) {
        navigate("/login");
        return;
      }

      const fetchJwt = await axios.post(
        apiToVerify,
        {},
        { headers: { Authorization: `Bearer ${userToken}` } }
      );

      if (fetchJwt.data.message === "success") {
        localStorage.removeItem("token");
      }
      navigate("/login");
    } catch (e) {
      console.error(e.response?.data || e.message);
      navigate("/login");
    }
  };

  return handleLogout;
};
