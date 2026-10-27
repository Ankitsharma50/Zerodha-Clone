import { useState, useEffect } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function LoginPage() {
  const [loginInput, setLoginInput] = useState("");
  const [userPassword, setUserPassword] = useState("");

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
    try {
      const response = await axios.post("http://localhost:8080/login", {
        username: loginInput,
        password: userPassword,
      });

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
        window.location.href = `http://localhost:5174/?token=${token}&username=${username}&email=${email}`;
      }, 1500);
    } catch (err) {
      // Fire error flash message using the message from your backend
      toast.error(
        err.response?.data?.message || "Login failed. Please try again."
      );

      // Clear the form fields on error so they can try again fresh
      setLoginInput("");
      setUserPassword("");
    }
  };

  return (
    <div className="w-full h-screen flex items-center justify-center bg-white">
      {/* Add the ToastContainer so notifications can render */}
      <ToastContainer position="top-center" autoClose={3000} />

      <div className="w-full max-w-md px-6 py-6 border border-[#eee] rounded-sm shadow-lg shadow-[#00000014]">
        <form
          className="flex flex-col items-center w-full"
          onSubmit={handleUserLogin}
        >
          <img
            src="/assets/zerodha_logo.jpeg"
            alt="brand_logo"
            className="h-12 w-auto mx-auto mb-6"
          />
          <h2 className="text-3xl text-[#387ed1] font-medium mb-8 text-center">
            Login to Zerodha
          </h2>
          
          <div className="flex flex-col gap-[15px] w-full mb-[20px]">
            <input
              type="text"
              placeholder="Enter email or username"
              value={loginInput}
              onChange={(e) => setLoginInput(e.target.value)}
              className="w-full h-[50px] py-[10px] px-[15px] text-base text-gray-800 placeholder:text-gray-500 border border-[#eee] rounded focus:ring-2 focus:ring-[#2d85f1] focus:outline-none transition-colors"
              required
            />
            <input
              type="password"
              placeholder="Enter your password"
              value={userPassword}
              onChange={(e) => setUserPassword(e.target.value)}
              className="w-full h-[50px] py-[10px] px-[15px] text-base text-gray-800 placeholder:text-gray-500 border border-[#eee] rounded focus:ring-2 focus:ring-[#2d85f1] focus:outline-none transition-colors"
              required
            />
          </div>

          <button
            type="submit"
            className="w-4/5 px-[30px] h-[45px] bg-[#387ed1] rounded text-lg text-[#fff] font-medium hover:bg-[#2067b5] transition-colors"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;