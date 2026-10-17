import SignupButton from "../SignupButton.jsx"
function Hero() {
    return (
        <main className="px-5 pb-30">
            <div className="mt-[80px] px-23 flex justify-center">
                <img src="/assets/HomePage/landing.svg" alt="landing_img" className="w-[910px] h-[410px]"/>
            </div>
            <div className="flex flex-col align-center mt-15">
                <p className="text-3xl text-[#424242] font-medium tracking-wider text-center">Invest in everything</p>
                <p className="text-xl text-[#424242] font-normal text-center mt-4.25 mb-4.75">Online platform to invest in stocks, IPOs, derivatives, mutual funds, ETFs, bonds, and more.</p>
            </div>
            <div className="flex justify-center mt-6.25">
                <SignupButton/>
            </div>
        </main>
    );
}

export default Hero;