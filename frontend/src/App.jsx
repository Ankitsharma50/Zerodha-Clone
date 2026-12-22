import { Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import axios from "axios";
import HomePage from "./landing_pages/home/HomePage.jsx";
import AboutPage from "./landing_pages/about/AboutPage.jsx";
import ProductPage from "./landing_pages/product/ProductPage.jsx";
import PricingPage from "./landing_pages/pricing/PricingPage.jsx";
import SupportPage from "./landing_pages/support/SupportPage.jsx";
import SignupPage from "./landing_pages/signup/SignupPage.jsx";
import LoginPage from "./landing_pages/LoginPage.jsx";

function App() {
  useEffect(() => {
    let wakeupCount = 0;
    let intervalId;

    const backendWakeUp = async () => {
      try {
        await axios.get(`${API_URL}/health`);
        clearInterval(intervalId);
      } catch (err) {
        // Ignore errors while the backend is waking up
      }
    };

    backendWakeUp();

    intervalId = setInterval(() => {
      wakeupCount++;
      if (wakeupCount >= 5) {
        clearInterval(intervalId);
        return;
      }
      backendWakeUp();
    }, 5000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/products" element={<ProductPage />} />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/support" element={<SupportPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/login" element={<LoginPage />} />
    </Routes>
  );
}

export default App;
