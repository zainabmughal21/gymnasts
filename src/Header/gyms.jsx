import react from "react";
import { Info, MapPin, Bookmark } from "lucide-react";
import { Link } from "react-router-dom";
import { TfiLocationPin } from "react-icons/tfi";

import { MdOutlineNotInterested } from "react-icons/md";

const Gyms = () => {

    const gyms = [
        { name: "Gymnastics", location: "faizabad", image: "https://t4.ftcdn.net/jpg/08/09/48/25/360_F_809482598_iFY3RUsAXrpaJAuFh2UijLuLhGMQYJDb.jpg", whatwO: "Join us for expert-led training, top-class equipment, personalized workout plans, and a supportive community that keeps you motivated.", restriction: "females only" },
        { name: "Gym Flow", location: "lahore", image: "https://t4.ftcdn.net/jpg/08/09/48/25/360_F_809482598_iFY3RUsAXrpaJAuFh2UijLuLhGMQYJDb.jpg", whatwO: "Join us for expert-led training, top-class equipment, personalized workout plans, and a supportive community that keeps you motivated.", restriction: "males only" },
        { name: "Fitness", location: "peshawar", image: "https://t4.ftcdn.net/jpg/08/09/48/25/360_F_809482598_iFY3RUsAXrpaJAuFh2UijLuLhGMQYJDb.jpg", whatwO: "Join us for expert-led training, top-class equipment, personalized workout plans, and a supportive community that keeps you motivated.", restriction: "Open to all" },
        { name: "Fit Lab", location: "Rawalpindi", image: "https://t4.ftcdn.net/jpg/08/09/48/25/360_F_809482598_iFY3RUsAXrpaJAuFh2UijLuLhGMQYJDb.jpg", whatwO: "Join us for expert-led training, top-class equipment, personalized workout plans, and a supportive community that keeps you motivated.", restriction: "females only" },
        { name: "Pulse Gym", location: "Islamabad", image: "https://t4.ftcdn.net/jpg/08/09/48/25/360_F_809482598_iFY3RUsAXrpaJAuFh2UijLuLhGMQYJDb.jpg", whatwO: "Join us for expert-led training, top-class equipment, personalized workout plans, and a supportive community that keeps you motivated.", restriction: "males only" },
        { name: "Abs And Biceps", location: "gulberg ", image: "https://t4.ftcdn.net/jpg/08/09/48/25/360_F_809482598_iFY3RUsAXrpaJAuFh2UijLuLhGMQYJDb.jpg", whatwO: "Join us for expert-led training, top-class equipment, personalized workout plans, and a supportive community that keeps you motivated.", restriction: "females only" },
        { name: "The Muscle Factory", location: "Lahore", image: "https://t4.ftcdn.net/jpg/08/09/48/25/360_F_809482598_iFY3RUsAXrpaJAuFh2UijLuLhGMQYJDb.jpg", whatwO: "Join us for expert-led training, top-class equipment, personalized workout plans, and a supportive community that keeps you motivated.", restriction: "males only" },
        { name: "Zenith Fitness", location: "faizabad", image: "https://t4.ftcdn.net/jpg/08/09/48/25/360_F_809482598_iFY3RUsAXrpaJAuFh2UijLuLhGMQYJDb.jpg", whatwO: "Join us for expert-led training, top-class equipment, personalized workout plans, and a supportive community that keeps you motivated.", restriction: "for females only" },
    ];



    return (
        <>
            {/* <div>
                <h1 className="text-5xl text-center font-bold mt-28 mb-4 gradient-text text-gray-800 font-oswald">Lets Find A Gym Near You !</h1>
                <p className="text-lg text-center font-medium mt-4 mb-24  text-gray-800 font-oswald"> Explore gyms in your area and start your fitness journey today.</p>
                <div className="flex flex-wrap gap-8 m-8 ml-20">
                    {gyms.map((gym, index) => (
                        <div key={index}>
                            <div >
                                <div className="bg-white/50  w-[310px] h-[400px] rounded-3xl shadow-lg m-2 p-3 transition-all duration-300 ease-in-out transform hover:-translate-y-4">
                                    <img src={gym.image} alt={gym.name} className="rounded-3xl w-96 h-48 justify-center mt-2" />
                                    <div>
                                        
                                        <h2 className="font-oswald font-semibold italic text-lg">{gym.name}</h2>
                                    </div>
                                    <h2>{gym.location}</h2>
                                    <div className="relative group inline-block">
                                        <Info className="w-5 h-5 text-gray-500 cursor-pointer" />

                                       
                                        <span className="absolute bottom-full mb-2 px-2 py-1 text-xs text-white 
    bg-black/30 backdrop-blur-sm rounded-md opacity-0 
    group-hover:opacity-100 transition-opacity duration-200 shadow-lg">
                                            info'
                                        </span>
                                    </div>
                                    <div>
                                        <Link
                                        to="/register">
                                            <button className="bg-black text-lg w-64 h-10 mt-10 font-oswald font-semibold text-white border-2 border-transparent rounded-xl hover:rounded-full ">
                                                join
                                            </button>
                                        </Link>
                                    </div>


                                </div>
                            </div>

                        </div>
                    ))}

                </div>
                <div>
                    <Link
                    to="/gymregisteration">
                    <button className="bg-black w-64 h-14 text-white font-semibold text-lg rounded-xl hover:rounded-full my-24  animate-updown">
                        Register your gym

                    </button>
                    </Link>
                </div>
            </div> */}
            <div className="flex flex-wrap gap-8 m-8 ml-20">
                {gyms.map((gym, index) => (
                    <div key={index}>
                        <div className="group bg-white/50 w-[310px] h-[400px] rounded-3xl shadow-lg m-2 p-3 transition-all duration-300 ease-in-out transform hover:-translate-y-2 ">

                            {/* Image - always visible */}
                            <img
                                src={gym.image}
                                alt={gym.name}
                                className="rounded-3xl w-96 h-48 justify-center mt-2"
                            />

                            {/* Default View (name + paragraph only) */}
                            <div className="group-hover:hidden">
                                <h2 className="font-oswald font-semibold italic text-lg mt-3 ml-3 text-center">
                                    {gym.name}
                                </h2>
                                <p className="text-sm text-gray-400 w-[260px] mt-2 ml-3">{gym.whatwO}</p>
                            </div>

                            {/* Hover View (location + info + restriction + join button) */}
                            <div className="hidden group-hover:flex flex-col items-center mt-4 space-y-3">
                                {/* Location */}
                                <div className="flex gap-2">
                                    <span className="flex items-center border-gray-100 text-sm rounded-[6px] px-2 h-6 bg-gray-50 text-gray-400">
                                        <MapPin className="w-4 h-4 mr-1 text-sm" /> {gym.location}
                                    </span>
                                    <div className="relative group/tooltip inline-block">
                                        {/* <div className="items-center pt-1 border-gray-100 text-sm rounded-[6px] px-2 h-6 bg-gray-50 text-gray-400">
                                            <Info className="w-4 h-4 text-gray-400 cursor-pointer" />
                                            <span className="absolute bottom-full  px-2 py-1 text-xs text-white 
              bg-black/30 backdrop-blur-sm rounded-md opacity-0 
              group-hover/tooltip:opacity-100 transition-opacity duration-200 shadow-lg">
                                                Memberships available
                                            </span>
                                        </div> */}
                                    </div>

                                    {/* Restriction */}
                                    <span className="flex items-center border-gray-100 text-sm rounded-[6px] px-2 h-6 bg-gray-50 text-red-300">
                                        <MdOutlineNotInterested className="w-4 h-4 mr-1 text-sm" /> {gym.restriction}
                                    </span>
                                </div>

                                {/* Info icon with tooltip */}


                                {/* Join Button */}
                                <Link to="/memberregister">
                                    <button className="bg-black text-lg w-64 h-10 mt-16 font-oswald font-semibold text-white border-2 border-transparent rounded-xl hover:rounded-full  ">
                                        Join
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div>
                    <Link
                    to="/gymregisteration">
                    <button className="bg-black w-64 h-14 text-white font-semibold text-lg rounded-xl hover:rounded-full my-24  animate-updown">
                        Register your gym

                    </button>
                    </Link>
                </div>



        </>
    )
}
export default Gyms;
