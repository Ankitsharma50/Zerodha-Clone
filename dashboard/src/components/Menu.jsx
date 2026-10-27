import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Menu = () => {
  const [selectedOption, setSelectedOption] = useState(0);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    //Check if the URL has data from the login page
    const urlParams = new URLSearchParams(window.location.search);
    const urlToken = urlParams.get("token");
    const urlUsername = urlParams.get("username");
    const urlEmail = urlParams.get("email");

    if (urlToken && urlUsername) {
      //Save it to Port 5174's local storage
      localStorage.setItem("token", urlToken);
      localStorage.setItem("username", urlUsername);
      localStorage.setItem("email", urlEmail);

      //Set the state to update the Menu UI
      setIsLoggedIn(true);
      setUsername(urlUsername);
      setEmail(urlEmail);

      //Clean the URL so the long token disappears from the address bar
      window.history.replaceState(null, "", window.location.pathname);
    } else {
      // If there's no URL data, just check standard local storage like normal
      const token = localStorage.getItem("token");
      const storedUsername = localStorage.getItem("username");
      const storedEmail = localStorage.getItem("email");

      if (token && storedUsername) {
        setIsLoggedIn(true);
        setUsername(storedUsername);
        setEmail(storedEmail || "");
      }
    }
  }, []);

  const handleOptionClick = (index) => {
    setSelectedOption(index);
  };

  const handleProfileClick = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("email");
    setIsLoggedIn(false);
    window.location.href = "http://localhost:5173/login";
  };

  const handleLoginRedirect = () => {
    window.location.href = "http://localhost:5173/login";
  };

  const menuClass = "menu";
  const activeMenuClass = "menu selected";

  return (
    <div className="menu-container">
      <img
        src="/assets/logo.png"
        style={{ width: "auto", height: "16px" }}
        alt="logo"
      />
      <div className="menus">
        <ul>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/"
              onClick={() => handleOptionClick(0)}
            >
              <p className={selectedOption === 0 ? activeMenuClass : menuClass}>
                Dashboard
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/orders"
              onClick={() => handleOptionClick(1)}
            >
              <p className={selectedOption === 1 ? activeMenuClass : menuClass}>
                Orders
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/holdings"
              onClick={() => handleOptionClick(2)}
            >
              <p className={selectedOption === 2 ? activeMenuClass : menuClass}>
                Holdings
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/positions"
              onClick={() => handleOptionClick(3)}
            >
              <p className={selectedOption === 3 ? activeMenuClass : menuClass}>
                Positions
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/funds"
              onClick={() => handleOptionClick(4)}
            >
              <p className={selectedOption === 4 ? activeMenuClass : menuClass}>
                Funds
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/apps"
              onClick={() => handleOptionClick(5)}
            >
              <p className={selectedOption === 5 ? activeMenuClass : menuClass}>
                Apps
              </p>
            </Link>
          </li>
        </ul>
        <hr />

        {/* Profile Section */}
        <div
          className="profile"
          onClick={handleProfileClick}
          style={{ position: "relative", cursor: "pointer" }}
        >
          <div className="avatar">
            {isLoggedIn && username
              ? username.substring(0, 2).toUpperCase()
              : "ZU"}
          </div>
          <p
            className="username"
            style={{
              color: isProfileDropdownOpen ? "#ff5722" : "inherit",
              fontWeight: "600",
              transition: "color 0.2s ease-in-out",
            }}
          >
            {isLoggedIn && username ? username : "USERID"}
          </p>
          {isProfileDropdownOpen && (
            <div
              style={{
                position: "absolute",
                top: "100%",
                right: "0",
                marginTop: "10px",
                width: "200px",
                backgroundColor: "white",
                border: "1px solid #eee",
                borderRadius: "4px",
                boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                display: "flex",
                flexDirection: "column",
                zIndex: 50,
                cursor: "default",
              }}
              onClick={(e) => e.stopPropagation()} // Prevents closing when clicking inside the menu
            >
              {/* 1. Username, Email, and Close Icon Block */}
              <div
                style={{
                  padding: "15px",
                  borderBottom: "1px solid #eee",
                  position: "relative",
                }}
              >
                {/* The Cross Icon Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation(); // Stops the click from triggering the main profile button
                    setIsProfileDropdownOpen(false);
                  }}
                  style={{
                    position: "absolute",
                    top: "10px",
                    right: "15px",
                    background: "none",
                    border: "none",
                    fontSize: "16px",
                    cursor: "pointer",
                    color: "#9b9b9b",
                    padding: "0",
                  }}
                  title="Close menu"
                >
                  ✕
                </button>

                <p
                  style={{
                    margin: 0,
                    fontWeight: "500",
                    color: "#424242",
                    fontSize: "16px",
                    paddingRight: "20px",
                  }}
                >
                  {isLoggedIn ? username : "Guest"}
                </p>
                <p
                  style={{
                    margin: 0,
                    color: "#9b9b9b",
                    fontSize: "12px",
                    marginTop: "4px",
                  }}
                >
                  {isLoggedIn ? email : "Not logged in"}
                </p>
              </div>
              <Link
                to="/apps"
                style={{
                  padding: "12px 15px",
                  textDecoration: "none",
                  color: "#424242",
                  fontSize: "14px",
                }}
                onClick={() => setIsProfileDropdownOpen(false)}
              >
                Apps
              </Link>
              <Link
                to="/support"
                style={{
                  padding: "12px 15px",
                  textDecoration: "none",
                  color: "#424242",
                  fontSize: "14px",
                }}
                onClick={() => setIsProfileDropdownOpen(false)}
              >
                Support
              </Link>

              <div style={{ borderTop: "1px solid #eee" }}></div>
              {isLoggedIn ? (
                <button
                  onClick={handleLogout}
                  style={{
                    padding: "12px 15px",
                    background: "none",
                    border: "none",
                    color: "#ff5722",
                    textAlign: "left",
                    cursor: "pointer",
                    fontSize: "14px",
                    width: "100%",
                  }}
                >
                  Logout
                </button>
              ) : (
                <button
                  onClick={handleLoginRedirect}
                  style={{
                    padding: "12px 15px",
                    background: "none",
                    border: "none",
                    color: "#387ed1",
                    textAlign: "left",
                    cursor: "pointer",
                    fontSize: "14px",
                    width: "100%",
                  }}
                >
                  Login
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Menu;
