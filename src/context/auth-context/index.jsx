import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  initialSignInFormData,
  initialSignUpFormData,
} from "@/config";

import {
  checkAuthService,
  loginService,
  registerService,
} from "@/services";

export const AuthContext = createContext(null);

// ================= SKELETON =================
const Skeleton = () => {
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="animate-pulse space-y-4 w-72">
        <div className="h-6 bg-gray-300 rounded"></div>
        <div className="h-6 bg-gray-300 rounded"></div>
        <div className="h-6 bg-gray-300 rounded w-2/3"></div>
      </div>
    </div>
  );
};

export default function AuthProvider({ children }) {
  const navigate = useNavigate();

  // ================= STATES =================
  const [signInFormData, setSignInFormData] = useState(initialSignInFormData);
  const [signUpFormData, setSignUpFormData] = useState(initialSignUpFormData);

  const [auth, setAuth] = useState({
    authenticate: false,
    user: null,
  });

  const [loading, setLoading] = useState(true);

  // ================= REGISTER =================
  const handleRegisterUser = async (e) => {
    e.preventDefault();

    try {
      const response = await registerService(signUpFormData);

      if (response.success && response.data?.accessToken) {

        // ✅ Save token
        sessionStorage.setItem("accessToken", response.data.accessToken);

        // 🔥 Save user (IMPORTANT)
        localStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        );

        // ✅ Set auth
        setAuth({
          authenticate: true,
          user: response.data.user,
        });

        setSignUpFormData(initialSignUpFormData);

        // Redirect
        if (response.data.user.role === "instructor") {
          navigate("/instructor");
        } else {
          navigate("/home");
        }

      } else {
        alert(response.message || "Registration failed");
      }

    } catch (error) {
      console.error(error.response?.data || error);
    }
  };

  // ================= LOGIN =================
  const handleLoginUser = async (e) => {
    e.preventDefault();

    try {
      const response = await loginService(signInFormData);

      console.log("Login Response:", response);

      if (response.success && response.data?.accessToken) {

        // ✅ Save token
        sessionStorage.setItem("accessToken", response.data.accessToken);

        // 🔥🔥🔥 SAVE USER (MAIN FIX)
        localStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        );

        console.log("✅ User saved:", response.data.user);

        // ✅ Set auth
        setAuth({
          authenticate: true,
          user: response.data.user,
        });

        // Redirect
        if (response.data.user.role === "instructor") {
          navigate("/instructor");
        } else {
          navigate("/home");
        }

      } else {
        setAuth({
          authenticate: false,
          user: null,
        });
      }

    } catch (error) {
      console.error(error.response?.data || error);

      setAuth({
        authenticate: false,
        user: null,
      });
    }
  };

  // ================= LOGOUT =================
  const handleLogout = () => {
    sessionStorage.removeItem("accessToken");

    // 🔥 REMOVE USER
    localStorage.removeItem("user");

    setAuth({
      authenticate: false,
      user: null,
    });

    navigate("/login");
  };

  // ================= CHECK AUTH =================
  const checkAuthUser = async () => {
    try {
      const data = await checkAuthService();

      if (data?.success) {
        setAuth({
          authenticate: true,
          user: data.data.user,
        });

        // 🔥 Sync localStorage
        localStorage.setItem(
          "user",
          JSON.stringify(data.data.user)
        );

      } else {
        sessionStorage.removeItem("accessToken");
        localStorage.removeItem("user");

        setAuth({
          authenticate: false,
          user: null,
        });
      }

    } catch (error) {
      console.log("Auth Check Failed:", error.response?.data || error);

      sessionStorage.removeItem("accessToken");
      localStorage.removeItem("user");

      setAuth({
        authenticate: false,
        user: null,
      });
    }

    setLoading(false);
  };

  // ================= INITIAL AUTH CHECK =================
  useEffect(() => {
    const token = sessionStorage.getItem("accessToken");

    if (token) {
      checkAuthUser();
    } else {
      setLoading(false);
    }
  }, []);

  // ================= PROVIDER =================
  return (
    <AuthContext.Provider
      value={{
        signInFormData,
        setSignInFormData,
        signUpFormData,
        setSignUpFormData,
        handleRegisterUser,
        handleLoginUser,
        handleLogout,
        auth,
        loading,
      }}
    >
      {loading ? <Skeleton /> : children}
    </AuthContext.Provider>
  );
}