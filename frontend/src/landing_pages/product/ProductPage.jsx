import Hero from "./Hero.jsx";
import Navbar from "../Navbar.jsx";
import Footer from "../Footer.jsx";
import LeftSection from "./LeftSection.jsx";
import RightSection from "./RightSection.jsx";
import Universe from "./Universe.jsx";

function ProductPage() {
  return (
    <>
      <Navbar />
      <Hero />
      <LeftSection
        imageURL="/assets/ProductsPage/products-kite.png"
        productName="Cometra Terminal"
        description="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Cometra Terminal experience seamlessly on your Android and iOS devices."
        tryDemo={true}
        learnMore={true}
        googlePlay={true}
        appStore={true}
      />
      <RightSection
        imageURL="/assets/ProductsPage/products-console.png"
        productName="Cometra Analytics"
        description="The central dashboard for your Cometra account. Gain insights into your trades and investments with in-depth reports and visualisations."
        linkText="Learn more"
      />
      <LeftSection
        imageURL="/assets/ProductsPage/products-coin.png"
        productName="Cometra Funds"
        description="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."
        tryDemo={true}
        googlePlay={true}
        appStore={true}
      />
      <RightSection
        imageURL="/assets/ProductsPage/landing.svg"
        productName="Cometra Terminal Connect API"
        description="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
        linkText="Cometra Terminal Connect"
      />
      <LeftSection
        imageURL="/assets/ProductsPage/varsity-products.svg"
        productName="Cometra Learn mobile"
        description="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
        tryDemo={false}
        learnMore={false}
        googlePlay={true}
        appStore={true}
      />
      <Universe/>
      <Footer/>
    </>
  );
}

export default ProductPage;
