import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "./Navbar.jsx";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:8080"
).replace(/\/$/, "");
const DASHBOARD_URL = (
  import.meta.env.VITE_DASHBOARD_URL || "http://localhost:5174"
).replace(/\/$/, "");

function LoginPage() {
  const [loginInput, setLoginInput] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Listen for the logout signal from the dashboard
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const action = urlParams.get("action");

    if (action === "logout") {
      localStorage.removeItem("token");
      localStorage.removeItem("username");
      localStorage.removeItem("email");
      // Clean up the URL so the user doesn't see ?action=logout
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, []);

  const handleUserLogin = async (evt) => {
    evt.preventDefault();
    if (loading) return;
    setLoading(true);

    try {
      const response = await axios.post(
        `${API_URL}/login`,
        {
          username: loginInput,
          password: userPassword,
        },
        { timeout: 15000 },
      );

      const token = response.data.token;
      const username = response.data.user.username;
      const email = response.data.user.email;

      localStorage.setItem("token", token);
      localStorage.setItem("username", username);
      localStorage.setItem("email", email);

      toast.success("Login successful! Redirecting...");

      // Clear the form fields on success
      setLoginInput("");
      setUserPassword("");

      setTimeout(() => {
        window.location.href = `${DASHBOARD_URL}/?token=${encodeURIComponent(token)}&username=${encodeURIComponent(username)}&email=${encodeURIComponent(email || "")}`;
      }, 1500);
    } catch (err) {
      // Fire error flash messages using the message from your backend
      if (err.response && err.response.status < 500) {
        toast.error(
          err.response.data?.message || "Login failed. Please try again.",
        );

        // Clear the form fields on error so they can try again fresh
        setLoginInput("");
        setUserPassword("");
      } else {
        toast.error(
          "Server is waking up. Please wait ~30 seconds and try again.",
        );
      }
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen flex flex-col bg-white">
      <Navbar />
      <ToastContainer position="top-center" autoClose={3000} />

      <div className="flex-1 w-full px-4 py-8 flex items-center justify-center">
        <div className="relative w-full max-w-md px-5 pb-6 pt-12 sm:px-8 sm:pt-12 sm:pb-8 border border-[#eee] rounded-sm shadow-lg shadow-[#00000014]">
          {/* Mobile-only back icon */}
          <Link
            to="/"
            aria-label="Back to home"
            title="Back to home"
            className="absolute top-3 left-3 inline-flex items-center justify-center w-9 h-9 rounded-full text-[#666] hover:text-[#387ed1] hover:bg-gray-100 transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </Link>

          <form
            className="flex flex-col items-center w-full"
            onSubmit={handleUserLogin}
          >
            <Link to="/">
              <img
                src="/assets/favicon.svg"
                alt="brand_logo"
                className="h-10 sm:h-12 w-auto mx-auto mb-5 sm:mb-6"
              />
            </Link>
            <h2 className="text-2xl sm:text-3xl text-[#387ed1] font-medium mb-6 sm:mb-8 text-center">
              Login to Cometra
            </h2>

            <div className="flex flex-col gap-3.5 sm:gap-[15px] w-full mb-5">
              <input
                type="text"
                placeholder="Enter email or username"
                value={loginInput}
                onChange={(e) => setLoginInput(e.target.value)}
                className="w-full h-[46px] sm:h-[50px] py-2.5 px-3.5 sm:px-[15px] text-sm sm:text-base text-gray-800 placeholder:text-gray-500 border border-[#eee] rounded focus:ring-2 focus:ring-[#2d85f1] focus:outline-none transition-colors"
                required
              />
              <input
                type="password"
                placeholder="Enter your password"
                value={userPassword}
                onChange={(e) => setUserPassword(e.target.value)}
                className="w-full h-[46px] sm:h-[50px] py-2.5 px-3.5 sm:px-[15px] text-sm sm:text-base text-gray-800 placeholder:text-gray-500 border border-[#eee] rounded focus:ring-2 focus:ring-[#2d85f1] focus:outline-none transition-colors"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-4/5 px-[30px] h-[44px] sm:h-[45px] bg-[#387ed1] rounded text-base sm:text-lg text-[#fff] font-medium hover:bg-[#2067b5] transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Logging in..." : "Login"}
            </button>

            <p className="text-xs text-[#9b9b9b] text-center mt-5">
              Don&apos;t have an account?{" "}
              <Link
                to="/signup"
                className="italic text-sm text-[#387ed1] hover:text-[#2067b5] hover:underline"
              >
                Sign up now
              </Link>
            </p>

            <p
              style={{
                marginTop: "12px",
                marginBottom: 0,
                fontSize: "12px",
                lineHeight: 1.5,
                color: "#64748B",
                textAlign: "center",
              }}
            >
              <strong style={{ color: "#387ED1" }}>Demo project:</strong>{" "}
              Simulated paper-trading app renamed from a Zerodha clone to
              Cometra. Not affiliated with Zerodha — do not enter real brokerage
              credentials.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
