import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Hero() {
  const [userEmail, setUserEmail] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [username, setUsername] = useState("");

  const handleUserSignup = async (e) => {
    e.preventDefault();
    try {
      // 1. Register the user
      await axios.post("http://localhost:8080/signup", {
        email: userEmail,
        username: username,
        password: userPassword,
      });

      // 2. Automatically log them in to get the JWT token
      const loginResponse = await axios.post("http://localhost:8080/login", {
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
        window.location.href = `http://localhost:5174/?token=${token}&username=${loggedInUsername}&email=${loggedInEmail}`;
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
      <ToastContainer position="top-center" autoClose={5000}/>

      <div className="w-full mt-[100px] mb-[50px] py-[20px] text-center">
        <h1 className="text-3xl text-[#424242] font-medium mb-[10px]">
          Open a free demat and trading account online
        </h1>
        <p className="text-xl text-[#666]">
          Start investing brokerage free and join a community of 1.8+ crore
          investors and traders
        </p>
      </div>

      <div className="w-full max-w-5xl mx-auto flex items-center justify-between px-[20px]">
        <div className="w-1/2 flex justify-center">
          <img
            src="/assets/SignupPage/account_open.svg"
            alt="account_open_img"
            className="w-[90%] h-auto"
          />
        </div>

        <div className="w-1/2 pl-[40px]">
          <form onSubmit={handleUserSignup}>
            <h2 className="text-3xl text-[#424242] font-medium mb-[5px]">
              Signup now
            </h2>
            <p className="text-sm text-[#666] mb-[30px]">
              Or track your existing application
            </p>

            <div className="flex flex-col gap-[15px] w-[75%] mb-[20px]">
              <input
                type="email"
                placeholder="Enter your email"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                className="w-full h-[50px] py-[10px] px-[15px] text-base text-gray-800 placeholder:text-gray-500 border border-[#eee] rounded focus:outline-none focus:border-[#387ed1] transition-colors"
                required
              />
              <input
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full h-[50px] py-[10px] px-[15px] text-base text-gray-800 placeholder:text-gray-500 border border-[#eee] rounded focus:outline-none focus:border-[#387ed1] transition-colors"
                required
              />
              <input
                type="password"
                placeholder="Enter your password"
                value={userPassword}
                onChange={(e) => setUserPassword(e.target.value)}
                className="w-full h-[50px] py-[10px] px-[15px] text-base text-gray-800 placeholder:text-gray-500 border border-[#eee] rounded focus:outline-none focus:border-[#387ed1] transition-colors"
                required
              />
            </div>

            <button
              type="submit"
              className="px-[30px] h-[45px] bg-[#387ed1] rounded text-lg text-[#fff] font-medium hover:bg-[#2067b5] transition-colors"
            >
              Register
            </button>

            <p className="text-xs text-[#9b9b9b] w-[75%] mt-[25px]">
              If you are already registered,{" "}
              <Link
                to="/login"
                className="italic text-sm text-[#387ed1] hover:text-[#2067b5] hover:underline"
              >
                click here to login
              </Link>
            </p>

            <p className="text-xs text-[#9b9b9b] w-[75%] mt-[25px]">
              By proceeding, you agree to the Zerodha{" "}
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
