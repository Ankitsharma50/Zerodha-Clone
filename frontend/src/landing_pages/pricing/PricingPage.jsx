import Hero from "./Hero.jsx";
import Navbar  from "../Navbar.jsx";
import Charges from "./Charges.jsx";
import Explaination from "./Explaination.jsx";
import Footer from "../Footer.jsx";

function PricingPage() {
    return (
        <div>
            <Navbar/>
            <Hero/>
            <Charges/>
            <Explaination/>
            <Footer/>
        </div>
    );
}

export default PricingPage;