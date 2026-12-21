import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const FRONTEND_URL = (
  import.meta.env.VITE_FRONTEND_URL || "http://localhost:5173"
).replace(/\/$/, "");

const Menu = ({ isWatchlistOpen, setIsWatchlistOpen }) => {
  const location = useLocation();
  const currentPath = location.pathname;

  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const urlToken = urlParams.get("token");
    const urlUsername = urlParams.get("username");
    const urlEmail = urlParams.get("email");

    if (urlToken && urlUsername) {
      localStorage.setItem("token", urlToken);
      localStorage.setItem("username", urlUsername);
      localStorage.setItem("email", urlEmail || "");

      setIsLoggedIn(true);
      setUsername(urlUsername);
      setEmail(urlEmail || "");

      window.history.replaceState(null, "", window.location.pathname);
    } else {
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

  const handleProfileClick = () => {
    setIsMobileMenuOpen(false);
    setIsProfileDropdownOpen((prev) => !prev);
  };

  const handleMobileMenuClick = () => {
    setIsProfileDropdownOpen(false);
    setIsMobileMenuOpen((prev) => !prev);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("email");
    setIsLoggedIn(false);
    window.location.href = `${FRONTEND_URL}/login?action=logout`;
  };

  const handleLoginRedirect = () => {
    window.location.href = `${FRONTEND_URL}/login`;
  };

  const menuClass = "menu";
  const activeMenuClass = "menu selected";

  const navLinks = [
    { path: "/", label: "Dashboard" },
    { path: "/orders", label: "Orders" },
    { path: "/holdings", label: "Holdings" },
    { path: "/positions", label: "Positions" },
    { path: "/funds", label: "Funds" },
    { path: "/apps", label: "Apps" },
  ];

  return (
    <div className="menu-container">
      <div className="flex items-center gap-3">
        {/* Watchlist toggle button (visible on tablet/mobile <= 1024px) */}
        <button
          className="mobile-watchlist-btn"
          onClick={() => setIsWatchlistOpen(!isWatchlistOpen)}
          title="Toggle Watchlist"
        >
          <i className="fa-solid fa-chart-line"></i>
          <span>Watchlist</span>
        </button>

        <img
          src="/assets/logo.svg"
          alt="COMETRA"
          style={{ height: "20px", width: "auto", display: "block" }}
        />
      </div>

      <div className="menus">
        {/* Desktop & Tablet Nav Links */}
        <ul className="desktop-nav">
          {navLinks.map((item) => (
            <li key={item.path}>
              <Link style={{ textDecoration: "none" }} to={item.path}>
                <p
                  className={
                    currentPath === item.path ? activeMenuClass : menuClass
                  }
                >
                  {item.label}
                </p>
              </Link>
            </li>
          ))}
        </ul>

        <hr className="desktop-divider" />

        {/* Profile Section (Avatar + Username + Dropdown) */}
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
                zIndex: 110,
                cursor: "default",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                style={{
                  padding: "15px",
                  borderBottom: "1px solid #eee",
                  position: "relative",
                }}
              >
                <button
                  onClick={(e) => {
                    e.stopPropagation();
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
              <a
                href={`${FRONTEND_URL}/support`}
                style={{
                  padding: "12px 15px",
                  textDecoration: "none",
                  color: "#424242",
                  fontSize: "14px",
                }}
                onClick={() => setIsProfileDropdownOpen(false)}
              >
                Support
              </a>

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

        {/* Hamburger button (visible on mobile <= 768px) */}
        <button
          className="hamburger-btn"
          onClick={handleMobileMenuClick}
          aria-label="Toggle Menu"
        >
          <i
            className={`fa-solid ${isMobileMenuOpen ? "fa-xmark" : "fa-bars"}`}
          ></i>
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="mobile-nav-dropdown">
          {navLinks.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`mobile-nav-link ${
                currentPath === item.path ? "active" : ""
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Menu;
