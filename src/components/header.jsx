import react from "react";
import { Link } from "react-router-dom";
import {UserRound} from "lucide-react";

const Header = () => {

    return (
        <>
            <header className="h-16 top-0 left-0 w-full bg-white shadow-md shadow-gray-300 ">
                <div className="flex gap-36">


                    <Link to="/">
                        <div className="text-xl font-semibold p-4 ml-12 relative">
                        
                            Gymnasts</div>
                    </Link>

                    <ul className=" flex  items-end gap-10 justify-center p-4">

                        <Link to="/"><li>Home</li></Link>
                        <Link to="/"><li>Trainer</li></Link>
                        <Link to="/"><li>Member</li></Link>
                        <Link to="/Gyms"><li>Gyms</li></Link>
                        <Link to="/"><li>Bookings</li></Link>
                        <Link to="/"><li>Payments</li></Link>
                        <Link to="/contact us"><li>Contact Us</li></Link>
                    </ul>
                    <button className="bg-black text-white py-2 pl-4 mt-3 rounded-full w-24 h-10 ml-28 relative">
                        <UserRound className="h-4 w-4 absolute mt-1"/>
                        <Link
                            to="/loginpage">
                            Login
                        </Link>
                    </button>


                </div>
            </header>
        </>
    );
}
export default Header;