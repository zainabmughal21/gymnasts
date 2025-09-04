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
import Sidebar from "../components/sidebarr";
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

const Dashboard = () => {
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


    return (









        <div >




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



                        </div>
                    </div>
                </div>


                {/* <div>
                   

                   
                </div> */}
            </div>
        </div>


    );
};

export default Dashboard;
