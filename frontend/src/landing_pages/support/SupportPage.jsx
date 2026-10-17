import Navbar from "../Navbar.jsx";
import Footer from "../Footer.jsx";
import Hero from "./Hero.jsx";
import Categories from "./Categories.jsx";

function SupportPage() {
  return (
    <div className="w-full">
      <Navbar />
      <Hero/>
      <Categories/>
      <Footer />
    </div>
  );
}

export default SupportPage;
