import Topbar from "../components/topbar";
import { IoMdSearch } from "react-icons/io";
import { FaUsers, FaCalendarCheck, FaDumbbell } from "react-icons/fa";
import { User, Search, Mail } from "lucide-react";
import { HiMiniUsers } from "react-icons/hi2";
import { Bar } from "react-chartjs-2";
import { FaUserClock, FaExclamationTriangle, FaTools } from "react-icons/fa";
import { Link } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import { IoMail } from "react-icons/io5";
import Sidebar from "../components/sidebar";
import React, { useState } from "react";
import { X, ChevronRight } from "lucide-react";
import { Info } from "lucide-react";
import { IoIosArrowForward } from "react-icons/io";
import { MdOutlineSearch } from "react-icons/md";
import { FaBell } from "react-icons/fa";
import { FaUserCircle } from "react-icons/fa";



import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);



const nots = [
    { id: 1, type: "membership", message: "3 memberships expiring this week", time: "Today", icon: <FaUserClock className="text-blue-500" /> },
    { id: 2, type: "attendance", message: "Low attendance recorded in Yoga class", time: "2h ago", icon: <FaUsers className="text-orange-500" /> },
    { id: 3, type: "equipment", message: "Treadmill #4 needs maintenance", time: "1d ago", icon: <FaTools className="text-red-500" /> },
    { id: 4, type: "alert", message: "Payment overdue from 2 members", time: "3d ago", icon: <FaExclamationTriangle className="text-yellow-500" /> },
];

const activities = [
    { id: 1, message: "New member just logged in", time: "2m ago" },
    { id: 2, message: "On Duty Trainers Resignation", time: "3m ago" },
    { id: 3, message: "New member logged in", time: "30m ago" },
    { id: 4, message: "Trainer LoggediIn", time: "1hr ago" },
    { id: 5, message: "Member logged in ", time: "1 hr ago" },

];

const COLORS = ["#D1D5DB", "#6B7280", "#111827"];

const defaultData = [
    { name: "Memberships", value: 6400 },
    { name: "PT Sessions", value: 3200 },
    { name: "Classes", value: 2800 },
];



function LegendItem({ color, label }) {
    return (
        <div className="flex items-center gap-3 text-gray-700">
            <span
                className="inline-block h-3 w-3 rounded-full"
                style={{ backgroundColor: color }}
            />
            <span className="text-sm font-medium">{label}</span>
        </div>
    );
}

const Admin = () => {
    const data = {
        labels: [
            "Jan", "Feb", "Mar", "Apr", "May", "Jun",
            "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
        ],
        datasets: [
            {
                label: "Bookings",
                data: [
                    1200, 1800, 2000, 1800, 1400, 1500,
                    2200, 2800, 3000, 2800, 2400, 2100, // Added values for Jul–Dec
                ],
                borderColor: "#2563EB", // Tailwind blue-600
                backgroundColor: "rgba(37, 99, 235, 0.1)",
                fill: true,
                tension: 0.4, // smooth curve
                pointBackgroundColor: "#2563EB",
                pointBorderColor: "#fff",
                pointRadius: 5,
                pointHoverRadius: 7,
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: "#fff",
                titleColor: "#111",
                bodyColor: "#111",
                borderColor: "#e5e7eb",
                borderWidth: 1,
                padding: 10,
                callbacks: {
                    label: (context) => `$${context.parsed.y} Bookings`,
                },
            },
        },
        scales: {
            x: {
                grid: { display: false },
                ticks: { color: "#6b7280" },
            },
            y: {
                grid: { drawBorder: false, color: "#f3f4f6" },
                ticks: { color: "#6b7280" },
            },
        },
    };


    // const total = data.reduce((sum, d) => sum + (Number(d.value) || 0), 0);
    // const [collapsed, setCollapsed] = useState(false);
    // const [activeItem, setActiveItem] = useState("Dashboard");

    // Booking Chart


    return (
        <div className="bg-gray-100 h-screen p-1 overflow-hidden">
            <div className="flex">
                {/* <div className="bg-[#524f4b] w-[200px] h-[710px] rounded-tl-2xl rounded-bl-2xl">
                    sxdcfgvjnmkl
                </div>
                  <div className="bg-black/85 w-[400px] h-[710px] rounded-tr-2xl rounded-br-2xl">
                    sxdcfgvjnmkl
                </div> */}
                <div className=" h-[710px] bg-gray-100 ml-1">

                    {/* <div className="flex rounded-2xl overflow-hidden relative">
                       
                        <div
                            className={`${collapsed ? "w-0" : "w-20"
                                } bg-[#524f4b] text-white flex flex-col items-center justify-between py-6 transition-all duration-500`}
                        >
                            <button
                                onClick={() => setCollapsed(true)}
                                className="p-2 rounded-full hover:bg-gray-700 transition"
                            >
                                <X size={20} />
                            </button>
                            <div className="flex flex-col gap-4 text-sm">
                                <span>🏠</span>
                                <span>📩</span>
                                <span>⚙️</span>
                            </div>
                        </div>

                    
                        <div
                            className={`${collapsed ? "w-80" : "w-60"
                                } bg-black/85 text-white flex flex-col justify-between p-6 transition-all duration-500 relative`}
                        >
                            <div>
                                <h1 className="text-xl font-bold mb-4">Main Sidebar</h1>
                                <ul className="space-y-2">
                                   
                                    <li
                                        onClick={() => setActiveItem("Dashboard")}
                                        className={`rounded-lg p-2 cursor-pointer transition ${activeItem === "Dashboard"
                                                ? "bg-gray-700"
                                                : "hover:bg-gray-800"
                                            }`}
                                    >
                                        Dashboard
                                    </li>

                                    
                                    <li
                                        onClick={() => setActiveItem("Profile")}
                                        className={`rounded-lg p-2 cursor-pointer transition ${activeItem === "Profile"
                                                ? "bg-gray-700"
                                                : "hover:bg-gray-800"
                                            }`}
                                    >
                                        Profile
                                    </li>

                                  
                                    <li
                                        onClick={() => setActiveItem("Settings")}
                                        className={`rounded-lg p-2 cursor-pointer transition ${activeItem === "Settings"
                                                ? "bg-gray-700"
                                                : "hover:bg-gray-800"
                                            }`}
                                    >
                                        Settings
                                    </li>
                                </ul>
                            </div>

                            
                            {collapsed && (
                                <button
                                    onClick={() => setCollapsed(false)}
                                    className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white text-black -p-2 rounded-full shadow hover:bg-gray-200 transition animate-wiggleX"
                                >
                                    <ChevronRight size={28} />
                                </button>
                            )}
                        </div>
                    </div> */}
                    <Sidebar />
                </div>





                <div className="">

                    <div className="border flex  w-[1518px] -ml-[320px] place-items-center rounded-2xl bg-black/85 text-gray-100 px-8 py-4  h-20">
                        <h1 className="justify-center text-3xl font-bold text-center">Dashboard</h1>
                        <div className="flex gap-4 place-items-center ml-[1200px]">
                            <MdOutlineSearch className="size-5 text-white "/>
                          <div className="relative group">
      {/* Bell Icon */}
      <FaBell className="size-6 text-white cursor-pointer group-hover:animate-bell" />

      {/* Red Dot */}
      <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500"></span>

      {/* Optional beep sound */}
      <audio id="beep-sound" src="/beep.mp3" preload="auto"></audio>
    </div>
                            <FaUserCircle className="size-4 text-white "/>

                        </div>
                    </div>

                    <div className="flex mt-2 ">

                        <div className="ml-">

                            <div className="flex gap-6 ml-4 my-1">
                                <div className="rounded-xl flex bg-white shadow-md text-black w-[277px] h-[120px] mb-2 flex-col justify-center items-center hover:shadow-xl">

                                    <h3 className="text-gray-500 text-sm font-semibold">Total Members</h3>
                                    <p className="text-xl font-bold">.</p>
                                </div>
                                <div className="rounded-xl bg-white shadow-md text-black w-[276px] h-[120px] mb-2 flex flex-col justify-center items-center hover:shadow-xl">

                                    <h3 className="text-gray-500 text-sm font-semibold">Total Trainers</h3>
                                    <p className="text-xl font-bold">.</p>
                                </div>
                                <div className="rounded-xl bg-white shadow-md text-black w-[276px] h-[120px] mb-2 flex flex-col justify-center items-center hover:shadow-xl">

                                    <h3 className="text-gray-500 text-sm font-semibold">Active Trainers</h3>
                                    <p className="text-xl font-bold">.</p>
                                </div>
                                <div className="rounded-xl bg-white shadow-md text-black w-[277px] h-[120px] mb-2 flex flex-col justify-center items-center hover:shadow-xl">
                                    {/* <FaDumbbell className="size-6 mb-1" /> */}
                                    <h3 className="text-gray-500 text-sm font-semibold">Active Members</h3>
                                    <p className="text-xl font-bold">.</p>
                                </div>
                            </div>


                            <div className="flex ml-1.5 gap-4">


                                <div className="rounded-2xl bg-white shadow-md text-black ml-2 w-[452px] h-[420px] p-4">
                                    <div >
                                        <div className="flex  mt-4 ml-4">
                                            <div className="flex   mb-4">
                                                <h3 className="font-semibold text-xl  ">Recent Activity</h3>
                                                <Info className=" size-5 text-gray-300 ml-1 mt-1.5" />
                                            </div>
                                            <h4 className="text-sm font-semibold text-blue-500  inline-flex ml-44">See all
                                                <IoIosArrowForward className="mt-1" />
                                            </h4>
                                        </div>

                                        <div className="space-y-2 my-24">
                                            no activity to show
                                            {/* {nots.map((activity) => (
                                                <div
                                                    key={activity.id}
                                                    className="flex items-center justify-between w-[400px] h-12 mx-2.5 bg-transparent rounded-lg px-3 py-2 shadow-sm border-transparent  hover:shadow-lg transition"
                                                >

                                                    <div className="flex items-center gap-3">
                                                        <div className="text-xl">{activity.icon}</div>
                                                        <p className="text-sm font-medium text-gray-700">{activity.message}</p>
                                                    </div>


                                                    <span className="text-xs text-gray-400">{activity.time}</span>
                                                </div>
                                            ))} */}
                                        </div>
                                    </div>
                                </div>
                                <div className="rounded-2xl bg-white shadow-md text-gray-800 ml-2 w-[703px] h-[420px] p-4 overflow-hidden">
                                    <h3 className="font-semibold mb-2 text-xl mt-3">Booking Overview</h3>
                                    <div className="flex items-center justify-between mb-4">

                                        <select className="border rounded-md text-sm px-1 py-1 ml-[520px]">
                                            <option>All time</option>
                                            <option>Last 6 months</option>
                                            <option>This year</option>
                                        </select>
                                    </div>

                                    <div className="text-3xl font-bold text-gray-900 -mt-10 -ml-[460px]">
                                        2,500
                                        <span className="ml-2 text-green-500 text-sm">+18%</span>
                                    </div>

                                    <div className="h-64 mt-8 ml-20" >
                                        <Line data={data} options={options} />
                                    </div>


                                    {/* {activities.map((activity) => (
                                        <div
                                            key={activity.id}
                                            className="relative flex items-center justify-between w-[400px] bg-[#f6f6f6] shadow-md rounded-xl px-4 py-3 my-2 mx-2 border border-gray-200 transform transition-transform duration-200 hover:scale-[1.04]"
                                        >

                                            <div className="flex items-center gap-3">
                                                <div className="relative inline-block">

                                                    <FaUserCircle className="size-6 text-gray-600" />

                                                    <span className="absolute bottom-0 right-0 block h-2 w-2 rounded-full bg-green-500 ring-2 ring-white"></span>
                                                </div>
                                                <div>
                                                    <p className="text-sm font-medium text-gray-800">{activity.message}</p>
                                                </div>
                                            </div>


                                            <span className="absolute bottom-2 right-4 text-xs text-gray-400">
                                                {activity.time}
                                            </span>
                                        </div>
                                    ))} */}
                                </div>
                            </div>
                        </div>


                        {/* <div>
                   

                    <div className="flex">
                        <div className="rounded-2xl bg-white shadow-md text-black ml-2 w-[315px] h-[240px] my-1 p-4 text-center items-center">

                            <div className="w-full rounded-2xl h-52 bg-transparent border-gray-300 p-4 shadow-sm ring-1 ring-gray-100">

                                <div className="">
                                    <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
                                    <div className="mt-4 ml-32 flex justify-center">
                                       
                                       
                            </div>
                        </div>

                        
                    </div>
                </div> */}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Admin;
