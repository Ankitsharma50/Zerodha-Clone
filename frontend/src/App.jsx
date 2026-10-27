import { Routes, Route } from "react-router-dom";
import HomePage from "./landing_pages/home/HomePage.jsx";
import AboutPage from "./landing_pages/about/AboutPage.jsx";
import ProductPage from "./landing_pages/product/ProductPage.jsx";
import PricingPage from "./landing_pages/pricing/PricingPage.jsx";
import SupportPage from "./landing_pages/support/SupportPage.jsx";
import SignupPage from "./landing_pages/signup/SignupPage.jsx";
import LoginPage from "./landing_pages/LoginPage.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/products" element={<ProductPage />} />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/support" element={<SupportPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/login" element={<LoginPage/>}/>
    </Routes>
  );
}

export default App;
