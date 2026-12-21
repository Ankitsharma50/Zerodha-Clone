import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:8080").replace(/\/$/, "");
const DASHBOARD_URL = (import.meta.env.VITE_DASHBOARD_URL || "http://localhost:5174").replace(/\/$/, "");

function Hero() {
  const [userEmail, setUserEmail] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [username, setUsername] = useState("");

  const handleUserSignup = async (e) => {
    e.preventDefault();
    try {
      // 1. Register the user
      await axios.post(`${API_URL}/signup`, {
        email: userEmail,
        username: username,
        password: userPassword,
      });

      // 2. Automatically log them in to get the JWT token
      const loginResponse = await axios.post(`${API_URL}/login`, {
        username: username,
        password: userPassword,
      });

      const token = loginResponse.data.token;
      const loggedInUsername = loginResponse.data.user.username;
      const loggedInEmail = loginResponse.data.user.email;

      // 3. Save to frontend's local storage
      localStorage.setItem("token", token);
      localStorage.setItem("username", loggedInUsername);
      localStorage.setItem("email", loggedInEmail);

      // 4. Fire success flash message
      toast.success("Registration successful! Redirecting to dashboard...");

      // 5. Wait 1.5 seconds, then send them to the dashboard with the token
      setTimeout(() => {
        window.location.href = `${DASHBOARD_URL}/?token=${encodeURIComponent(token)}&username=${encodeURIComponent(loggedInUsername)}&email=${encodeURIComponent(loggedInEmail || "")}`;
      }, 1500);
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Registration failed. Please try again.",
      );
      setUserEmail("");
      setUsername("");
      setUserPassword("");
      console.error(err);
    }
  };

  return (
    <div>
      <ToastContainer position="top-center" autoClose={5000} />

      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 sm:mt-16 lg:mt-[100px] mb-8 sm:mb-12 lg:mb-[50px] py-3 sm:py-5 text-center">
        <h1 className="text-2xl sm:text-3xl text-[#424242] font-medium mb-2.5 leading-snug">
          Open a free demat and trading account online
        </h1>
        <p className="text-sm sm:text-base lg:text-xl text-[#666] max-w-2xl mx-auto leading-relaxed">
          Start investing brokerage free and join a community of 1.8+ crore
          investors and traders
        </p>
      </div>

      <div className="w-full max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 md:gap-10 px-4 sm:px-6 lg:px-8 pb-10 sm:pb-14">
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="/assets/SignupPage/account_open.svg"
            alt="account_open_img"
            className="w-full max-w-[300px] sm:max-w-[360px] md:max-w-[90%] h-auto"
          />
        </div>

        <div className="w-full md:w-1/2 md:pl-8 lg:pl-[40px]">
          <form onSubmit={handleUserSignup}>
            <h2 className="text-2xl sm:text-3xl text-[#424242] font-medium mb-1">
              Signup now
            </h2>
            <p className="text-xs sm:text-sm text-[#666] mb-5 sm:mb-[30px]">
              Or track your existing application
            </p>

            <div className="flex flex-col gap-3.5 sm:gap-[15px] w-full md:w-[85%] lg:w-[75%] mb-5">
              <input
                type="email"
                placeholder="Enter your email"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                className="w-full h-[46px] sm:h-[50px] py-2.5 px-3.5 sm:px-[15px] text-sm sm:text-base text-gray-800 placeholder:text-gray-500 border border-[#eee] rounded focus:outline-none focus:border-[#387ed1] transition-colors"
                required
              />
              <input
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full h-[46px] sm:h-[50px] py-2.5 px-3.5 sm:px-[15px] text-sm sm:text-base text-gray-800 placeholder:text-gray-500 border border-[#eee] rounded focus:outline-none focus:border-[#387ed1] transition-colors"
                required
              />
              <input
                type="password"
                placeholder="Enter your password"
                value={userPassword}
                onChange={(e) => setUserPassword(e.target.value)}
                className="w-full h-[46px] sm:h-[50px] py-2.5 px-3.5 sm:px-[15px] text-sm sm:text-base text-gray-800 placeholder:text-gray-500 border border-[#eee] rounded focus:outline-none focus:border-[#387ed1] transition-colors"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto px-[30px] h-[44px] sm:h-[45px] bg-[#387ed1] rounded text-base sm:text-lg text-[#fff] font-medium hover:bg-[#2067b5] transition-colors cursor-pointer"
            >
              Register
            </button>

            <p className="text-xs text-[#9b9b9b] w-full md:w-[85%] lg:w-[75%] mt-5 sm:mt-[25px] leading-relaxed">
              If you are already registered,{" "}
              <Link
                to="/login"
                className="italic text-sm text-[#387ed1] hover:text-[#2067b5] hover:underline"
              >
                click here to login
              </Link>
            </p>

            <p className="text-xs text-[#9b9b9b] w-full md:w-[85%] lg:w-[75%] mt-4 sm:mt-[25px] leading-relaxed">
              By proceeding, you agree to the Cometra{" "}
              <a
                href="/terms"
                className="text-[#387ed1] hover:text-[#2067b5] hover:underline"
              >
                terms
              </a>{" "}
              &{" "}
              <a
                href="/policy"
                className="text-[#387ed1] hover:text-[#2067b5] hover:underline"
              >
                privacy policy
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Hero;