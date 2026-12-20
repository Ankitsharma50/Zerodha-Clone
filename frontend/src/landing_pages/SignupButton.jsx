import { Link } from "react-router";

function SignupButton() {
  return (
    <Link
      to="/signup"
      className="inline-block cursor-pointer py-2 px-6 sm:py-[10px] sm:px-[30px] bg-[#387ed1] hover:bg-[#222] text-base sm:text-lg lg:text-xl text-white font-medium rounded-sm transition-colors duration-200"
    >
      Sign up for free
    </Link>
  );
}

export default SignupButton;