import { Link } from 'react-router';

function SignupButton() {
    return (
        <Link 
            to="/signup" 
            className="inline-block cursor-pointer py-[10px] px-[30px] bg-[#387ed1] hover:bg-[#222] text-xl text-white font-medium rounded-sm transition-colors duration-200"
        >
            Sign up for free
        </Link>
    );
}

export default SignupButton;
