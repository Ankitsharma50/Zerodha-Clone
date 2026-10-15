import Education from "./Education.jsx";
import Hero from "./Hero.jsx";
import Pricing from "./Pricing.jsx";
import Trust from "./Trust.jsx";
import Navbar from "../Navbar.jsx";
import Footer from "../Footer.jsx"
import OpenAccount from "../OpenAccount.jsx"

function HomePage() {
    return (
        <div>
            <Navbar/>
            <Hero/>
            <Trust/>
            <Pricing/>
            <Education/>
            <OpenAccount/>
            <Footer/>
        </div>
    );
}

export default HomePage;