import React, { useState } from "react";
import { Circle } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaCircle } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import { IoMail } from "react-icons/io5";
import { FaBell } from "react-icons/fa";


const Topbar = () => {
    const [active, setActive] = useState();
    const [subActive, setSubActive] = useState("");


    return (
        <>
            <div>

                <div className="border flex place-items-start w-[1220px]  justify-between rounded-2xl bg-black/85 text-gray-100 px-4 mt-1  ml-1.5 h-36">
                    <div className="w-full gap-10 h-16 flex items-center justify-between px-2 bg-transparent text-white rounded-3xl relative">
                        {/* Title */}
                        <h1 className="text-xl font-bold w-36 "> Admin panel</h1>

                        {/* Nav Links */}
                        <div className="flex gap-24">
                            <nav className="flex gap-3 text-sm  mt-3 text-[#aca1a1]  relative">
                                {/* Dashboard */}

                                <button
                                    onClick={() => { setActive(1); setSubActive(""); }}
                                    className={`relative px-3 py-1 rounded-full transition-colors duration-200 ${active === 1 ? "text-white" : "hover:text-gray-200"
                                        }`}
                                >
                                    {active === 1 && (
                                        <motion.div
                                            layoutId="active-bg"
                                            className="absolute inset-0 bg-[#3d3a3a] rounded-full"
                                            transition={{ type: "spring", stiffness: 200, damping: 40 }}
                                        />
                                    )}
                                    <span className="relative z-10">Dashboard</span>

                                </button>


                                {/* Members */}

                                <button
                                    onClick={() => { setActive(2); setSubActive(""); }}
                                    className={`relative px-3 py-1 rounded-full transition-colors duration-200 ${active === 2 ? "text-white" : "hover:text-gray-200"
                                        }`}
                                >
                                    {active === 2 && (
                                        <motion.div
                                            layoutId="active-bg"
                                            className="absolute inset-0 bg-[#3d3a3a] rounded-full"
                                            transition={{ type: "spring", stiffness: 200, damping: 40 }}
                                        />
                                    )}
                                    <span className="relative z-10">Members</span>
                                </button>

                                {/* Trainers */}

                                <button
                                    onClick={() => { setActive(3); setSubActive(""); }}
                                    className={`relative px-3 py-1 rounded-full transition-colors duration-200 ${active === 3 ? "text-white" : "hover:text-gray-200"
                                        }`}
                                >
                                    {active === 3 && (
                                        <motion.div
                                            layoutId="active-bg"
                                            className="absolute inset-0 bg-[#3d3a3a] rounded-full"
                                            transition={{ type: "spring", stiffness: 200, damping: 40 }}
                                        />
                                    )}
                                    <span className="relative z-10">Trainers</span>
                                </button>


                                {/* Schedules */}

                                <button
                                    onClick={() => { setActive(4); setSubActive(""); }}
                                    className={`relative px-3 py-1 rounded-full transition-colors duration-200 ${active === 4 ? "text-white" : "hover:text-gray-200"
                                        }`}
                                >
                                    {active === 4 && (
                                        <motion.div
                                            layoutId="active-bg"
                                            className="absolute inset-0 bg-[#3d3a3a] rounded-full"
                                            transition={{ type: "spring", stiffness: 200, damping: 40 }}
                                        />
                                    )}
                                    <span className="relative z-10">Schedules</span>
                                </button>

                                {/* Equipments */}

                                <button
                                    onClick={() => { setActive(5); setSubActive("Available Equipments"); }}
                                    className={`relative px-3 py-1 rounded-full transition-colors duration-200 ${active === 5 ? "text-white" : "hover:text-gray-200"
                                        }`}
                                >
                                    {active === 5 && (
                                        <motion.div
                                            layoutId="active-bg"
                                            className="absolute inset-0 bg-[#3d3a3a] rounded-full"
                                            transition={{ type: "spring", stiffness: 200, damping: 40 }}
                                        />
                                    )}
                                    <span className="relative z-10">Equipments</span>

                                </button>


                                {/* Payments */}

                                <button
                                    onClick={() => { setActive(6); setSubActive("All Transactions"); }}
                                    className={`relative px-3 py-1 rounded-full transition-colors duration-200 ${active === 6 ? "text-white" : "hover:text-gray-200"
                                        }`}
                                >
                                    {active === 6 && (
                                        <motion.div
                                            layoutId="active-bg"
                                            className="absolute inset-0 bg-[#3d3a3a] rounded-full"
                                            transition={{ type: "spring", stiffness: 200, damping: 40 }}
                                        />
                                    )}
                                    <span className="relative z-10">Payments</span>
                                </button>



                            </nav>
                            <div className="flex gap-3 mt-4 mr-8 items-center">
                                <div className="border bg-transparent border-[#aca1a1] rounded-full w-8 h-8 flex items-center justify-center">
                                    <FaSearch className="size-4 text-[#aca1a1]" />
                                </div>
                                <div className="border bg-transparent border-[#aca1a1] rounded-full w-8 h-8 flex items-center justify-center">
                                    <IoMail className="size-4 text-[#aca1a1]" />
                                </div>
                                <div className="border bg-transparent border-[#aca1a1] rounded-full w-8 h-8 flex items-center justify-center">
                                    <FaBell className="size-4 text-[#aca1a1]" />
                                </div>
                            </div>
                        </div>

                        {active === 2 && (
                            <div className="absolute bottom-0 left-6 w-full top-[120px]">
                                <ul className="flex gap-3 -mt-4 text-sm text-[#aca1a1]">
                                    <li>
                                        <Link to="/allmembers/:id">
                                            <button
                                                onClick={() => setSubActive("All Members")

                                                }

                                                className={`relative overflow-hidden px-3 py-1 rounded-full transition-colors ${subActive === "All Members" ? "text-white" : "hover:bg-[#2a2727]"}`}
                                            >
                                                {subActive === "All Members" && (
                                                    <motion.div
                                                        layoutId="submenu-2-bg"
                                                        className="absolute inset-0 bg-[#3d3a3a] rounded-full"
                                                        transition={{ type: "spring", stiffness: 200, damping: 40 }}
                                                    />
                                                )}
                                                <div className="flex items-center gap-2 relative z-10">
                                                    <FaCircle className="size-2 text-red-800" />
                                                    All Members
                                                </div>
                                            </button>
                                        </Link>
                                    </li>

                                    {/* <li>
                                        <Link to="/activemembers/:id">
                                            <button
                                                onClick={() => setSubActive("Active Members")}
                                                className={`relative overflow-hidden px-3 py-1 rounded-full transition-colors ${subActive === "Active Members" ? "text-white" : "hover:bg-[#2a2727]"}`}
                                            >
                                                {subActive === "Active Members" && (
                                                    <motion.div layoutId="submenu-2-bg"
                                                        className="absolute inset-0 bg-[#3d3a3a] rounded-full"
                                                        transition={{ type: "spring", stiffness: 200, damping: 40 }} />
                                                )}
                                                <div className="flex items-center gap-2 relative z-10">
                                                    <FaCircle className="size-2 text-teal-600" />
                                                    Active Members
                                                </div>
                                            </button>
                                        </Link>

                                    </li> */}

                                    {/* <li>
                                        <Link to="/inactivemembers/:id">
                                            <button
                                                onClick={() => setSubActive("Inactive Members")}
                                                className={`relative overflow-hidden px-3 py-1 rounded-full transition-colors ${subActive === "Inactive Members" ? "text-white" : "hover:bg-[#2a2727]"}`}
                                            >
                                                {subActive === "Inactive Members" && (
                                                    <motion.div layoutId="submenu-2-bg"
                                                        className="absolute inset-0 bg-[#3d3a3a] rounded-full"
                                                        transition={{ type: "spring", stiffness: 200, damping: 40 }} />
                                                )}
                                                <div className="flex items-center gap-2 relative z-10">
                                                    <FaCircle className="size-2 text-[#cbb594]" />
                                                    Inactive Members
                                                </div>
                                            </button>
                                        </Link>
                                    </li> */}

                                    <li>
                                        <Link to="/attendance/:id">
                                            <button
                                                onClick={() => setSubActive("Attendance")}
                                                className={`relative overflow-hidden px-3 py-1 rounded-full transition-colors ${subActive === "Attendance" ? "text-white" : "hover:bg-[#2a2727]"}`}
                                            >
                                                {subActive === "Attendance" && (
                                                    <motion.div layoutId="submenu-2-bg"
                                                        className="absolute inset-0 bg-[#3d3a3a] rounded-full"
                                                        transition={{ type: "spring", stiffness: 200, damping: 40 }} />
                                                )}
                                                <div className="flex items-center gap-2 relative z-10">
                                                    <FaCircle className="size-2 text-blue-600" />
                                                    Attendence
                                                </div>
                                            </button>
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        )}

                        {active === 3 && (
                            <div className="absolute bottom-0 left-6 w-full top-[120px]">
                                <ul className="flex gap-3 -mt-4  text-sm text-[#aca1a1]">
                                    <li>
                                        <Link
                                            to="/alltrainers/:id">
                                            <button
                                                onClick={() => setSubActive("All Trainers")}
                                                className={`relative overflow-hidden px-3 py-1 rounded-full transition-colors ${subActive === "All Trainers" ? "text-white" : "hover:bg-[#2a2727]"}`}
                                            >
                                                {subActive === "All Trainers" && (
                                                    <motion.div layoutId="submenu-bg-3" className="absolute inset-0 bg-[#3d3a3a] rounded-full" transition={{ type: "spring", stiffness: 200, damping: 40 }} />
                                                )}
                                                <div className="flex items-center gap-2 relative z-10">
                                                    <FaCircle className="size-2 text-red-800" />
                                                    All Trainers
                                                </div>
                                            </button>
                                        </Link>
                                    </li>

                                    <li>
                                        <Link
                                            to="/onduty/:id">
                                            <button
                                                onClick={() => setSubActive("OnDuty Trainers")}
                                                className={`relative overflow-hidden px-3 py-1 rounded-full transition-colors ${subActive === "OnDuty Trainers" ? "text-white" : "hover:bg-[#2a2727]"}`}
                                            >
                                                {subActive === "OnDuty Trainers" && (
                                                    <motion.div layoutId="submenu-bg-3" className="absolute inset-0 bg-[#3d3a3a] rounded-full" transition={{ type: "spring", stiffness: 200, damping: 40 }} />
                                                )}
                                                <div className="flex items-center gap-2 relative z-10">
                                                    <FaCircle className="size-2 text-teal-600" />
                                                    OnDuty Trainers
                                                </div>
                                            </button>
                                        </Link>
                                    </li>

                                    <li>
                                        <Link
                                            to="/requests/:id">
                                            <button
                                                onClick={() => setSubActive("Requests")}
                                                className={`relative overflow-hidden px-3 py-1 rounded-full transition-colors ${subActive === "Requests" ? "text-white" : "hover:bg-[#2a2727]"}`}
                                            >
                                                {subActive === "Requests" && (
                                                    <motion.div layoutId="submenu-bg-3" className="absolute inset-0 bg-[#3d3a3a] rounded-full" transition={{ type: "spring", stiffness: 200, damping: 40 }} />
                                                )}
                                                <div className="flex items-center gap-2 relative z-10">
                                                    <FaCircle className="size-2 text-[#cbb594]" />
                                                    Requests
                                                </div>
                                            </button>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            to="/trainers/:id">
                                            <button
                                                onClick={() => setSubActive("Active Trainers")}
                                                className={`relative overflow-hidden px-3 py-1 rounded-full transition-colors ${subActive === "Active Trainers" ? "text-white" : "hover:bg-[#2a2727]"}`}
                                            >
                                                {subActive === "Active Trainers" && (
                                                    <motion.div layoutId="submenu-bg-3" className="absolute inset-0 bg-[#3d3a3a] rounded-full" transition={{ type: "spring", stiffness: 200, damping: 40 }} />
                                                )}
                                                <div className="flex items-center gap-2 relative z-10">
                                                    <FaCircle className="size-2 text-blue-600" />
                                                    Active Trainers
                                                </div>
                                            </button>
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        )}

                        {active === 4 && (
                            <div className="absolute bottom-0 left-6 w-full top-[120px]">
                                <ul className="flex gap-3 -mt-4  text-sm text-[#aca1a1]">
                                    <li>
                                        <Link
                                            to="/classes/:id">
                                            <button
                                                onClick={() => setSubActive("classes")}
                                                className={`relative overflow-hidden px-3 py-1 rounded-full transition-colors ${subActive === "classes" ? "text-white" : "hover:bg-[#2a2727]"}`}
                                            >
                                                {subActive === "classes" && (
                                                    <motion.div layoutId="submenu-bg-4" className="absolute inset-0 bg-[#3d3a3a] rounded-full" transition={{ type: "spring", stiffness: 200, damping: 40 }} />
                                                )}
                                                <div className="flex items-center gap-2 relative z-10">
                                                    <FaCircle className="size-2 text-red-800" />
                                                    Daily Classes
                                                </div>
                                            </button>
                                        </Link>
                                    </li>

                                    <li>
                                        <Link
                                            to="/weeklyclasses/:id">
                                            <button
                                                onClick={() => setSubActive("weeklyclasses")}
                                                className={`relative overflow-hidden px-3 py-1 rounded-full transition-colors ${subActive === "weeklyclasses" ? "text-white" : "hover:bg-[#2a2727]"}`}
                                            >
                                                {subActive === "weeklyclasses" && (
                                                    <motion.div layoutId="submenu-bg-4" className="absolute inset-0 bg-[#3d3a3a] rounded-full" transition={{ type: "spring", stiffness: 200, damping: 40 }} />
                                                )}
                                                <div className="flex items-center gap-2 relative z-10">
                                                    <FaCircle className="size-2 text-teal-600" />
                                                    Weekly classes
                                                </div>
                                            </button>
                                        </Link>
                                    </li>

                                    <li>
                                        <Link
                                            to="/strength/:id">
                                            <button
                                                onClick={() => setSubActive("strength")}
                                                className={`relative overflow-hidden px-3 py-1 rounded-full transition-colors ${subActive === "strength" ? "text-white" : "hover:bg-[#2a2727]"}`}
                                            >
                                                {subActive === "strength" && (
                                                    <motion.div layoutId="submenu-bg-4" className="absolute inset-0 bg-[#3d3a3a] rounded-full" transition={{ type: "spring", stiffness: 200, damping: 40 }} />
                                                )}
                                                <div className="flex items-center gap-2 relative z-10">
                                                    <FaCircle className="size-2 text-[#cbb594]" />
                                                    Class strength
                                                </div>
                                            </button>
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        )}

                        {active === 5 && (
                            <div className="absolute bottom-0 left-6 w-full top-[120px]">
                                <ul className="flex gap-3 -mt-4  text-sm text-[#aca1a1]">
                                    <li>
                                        <Link to="/available/:id">
                                            <button
                                                onClick={() => setSubActive("available")}
                                                className={`relative overflow-hidden px-3 py-1 rounded-full transition-colors ${subActive === "available" ? "text-white" : "hover:bg-[#2a2727]"}`}
                                            >
                                                {subActive === "available" && (
                                                    <motion.div layoutId="submenu-bg-5" className="absolute inset-0 bg-[#3d3a3a] rounded-full" transition={{ type: "spring", stiffness: 200, damping: 40 }} />
                                                )}
                                                <div className="flex items-center gap-2 relative z-10">
                                                    <FaCircle className="size-2 text-red-800" />
                                                    Available Equipments
                                                </div>
                                            </button>
                                        </Link>
                                    </li>

                                    <li>
                                        <Link to="/damaged/:id">
                                            <button
                                                onClick={() => setSubActive("damaged")}
                                                className={`relative overflow-hidden px-3 py-1 rounded-full transition-colors ${subActive === "damaged" ? "text-white" : "hover:bg-[#2a2727]"}`}
                                            >
                                                {subActive === "damaged" && (
                                                    <motion.div layoutId="submenu-bg-5" className="absolute inset-0 bg-[#3d3a3a] rounded-full" transition={{ type: "spring", stiffness: 200, damping: 40 }} />
                                                )}
                                                <div className="flex items-center gap-2 relative z-10">
                                                    <FaCircle className="size-2 text-teal-600" />
                                                    Damaged pcs
                                                </div>
                                            </button>
                                        </Link>
                                    </li>

                                    <li>
                                        <Link to="/inuse/:id">
                                            <button
                                                onClick={() => setSubActive("inuse")}
                                                className={`relative overflow-hidden px-3 py-1 rounded-full transition-colors ${subActive === "inuse" ? "text-white" : "hover:bg-[#2a2727]"}`}
                                            >
                                                {subActive === "inuse" && (
                                                    <motion.div layoutId="submenu-bg-5" className="absolute inset-0 bg-[#3d3a3a] rounded-full" transition={{ type: "spring", stiffness: 200, damping: 40 }} />
                                                )}
                                                <div className="flex items-center gap-2 relative z-10">
                                                    <FaCircle className="size-2 text-[#cbb594]" />
                                                    In Use
                                                </div>
                                            </button>
                                        </Link>
                                    </li>

                                    <li>
                                        <Link to="/purchasehistory/:id">
                                            <button
                                                onClick={() => setSubActive("purchasehistory")}
                                                className={`relative overflow-hidden px-3 py-1 rounded-full transition-colors ${subActive === "purchasehistory" ? "text-white" : "hover:bg-[#2a2727]"}`}
                                            >
                                                {subActive === "purchasehistory" && (
                                                    <motion.div layoutId="submenu-bg-5" className="absolute inset-0 bg-[#3d3a3a] rounded-full" transition={{ type: "spring", stiffness: 200, damping: 40 }} />
                                                )}
                                                <div className="flex items-center gap-2 relative z-10">
                                                    <FaCircle className="size-2 text-blue-600" />
                                                    Purchase History
                                                </div>
                                            </button>
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        )}

                        {active === 6 && (
                            <div className="absolute bottom-0 left-6 w-full top-[120px]">
                                <ul className="flex gap-3 -mt-4 text-sm text-[#aca1a1]">
                                    <li>
                                        <Link
                                            to="/alltransactions/:id">
                                            <button
                                                onClick={() => setSubActive("All Transactions")}
                                                className={`relative overflow-hidden px-3 py-1 rounded-full transition-colors ${subActive === "All Transactions" ? "text-white" : "hover:bg-[#2a2727]"}`}
                                            >
                                                {subActive === "All Transactions" && (
                                                    <motion.div layoutId="submenu-bg-6" className="absolute inset-0 bg-[#3d3a3a] rounded-full" transition={{ type: "spring", stiffness: 200, damping: 40 }} />
                                                )}
                                                <div className="flex items-center gap-2 relative z-10">
                                                    <FaCircle className="size-2 text-red-800" />
                                                    All Transactions
                                                </div>
                                            </button>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="/subscriptions/:id">
                                            <button
                                                onClick={() => setSubActive("Subscriptions")}
                                                className={`relative overflow-hidden px-3 py-1 rounded-full transition-colors ${subActive === "Attendance" ? "text-white" : "hover:bg-[#2a2727]"}`}
                                            >
                                                {subActive === "Subscriptions" && (
                                                    <motion.div layoutId="submenu-bg-6" className="absolute inset-0 bg-[#3d3a3a] rounded-full" transition={{ type: "spring", stiffness: 200, damping: 40 }} />
                                                )}
                                                <div className="flex items-center gap-2 relative z-10">
                                                    <FaCircle className="size-2 text-blue-600" />
                                                    Subscriptions
                                                </div>
                                            </button>
                                        </Link>
                                    </li>

                                    <li>
                                        <Link to="/pending/:id">
                                            <button
                                                onClick={() => setSubActive("Pending Payments")}
                                                className={`relative overflow-hidden px-3 py-1 rounded-full transition-colors ${subActive === "Pending Payments" ? "text-white" : "hover:bg-[#2a2727]"}`}
                                            >
                                                {subActive === "Pending Payments" && (
                                                    <motion.div layoutId="submenu-bg-6" className="absolute inset-0 bg-[#3d3a3a] rounded-full" transition={{ type: "spring", stiffness: 200, damping: 40 }} />
                                                )}
                                                <div className="flex items-center gap-2 relative z-10">
                                                    <FaCircle className="size-2 text-teal-600" />
                                                    Pending or completed Payments
                                                </div>
                                            </button>
                                        </Link>
                                    </li>

                                    {/* <li>
                                        <Link to="/pending/:id">
                                            <button
                                                onClick={() => setSubActive("Completed Payments")}
                                                className={`relative overflow-hidden px-3 py-1 rounded-full transition-colors ${subActive === "Inactive Members" ? "text-white" : "hover:bg-[#2a2727]"}`}
                                            >
                                                {subActive === "Completed Payments" && (
                                                    <motion.div layoutId="submenu-bg-6" className="absolute inset-0 bg-[#3d3a3a] rounded-full" transition={{ type: "spring", stiffness: 200, damping: 40 }} />
                                                )}
                                                <div className="flex items-center gap-2 relative z-10">
                                                    <FaCircle className="size-2 text-[#cbb594]" />
                                                    Completed Payments
                                                </div>
                                            </button>
                                        </Link>
                                    </li> */}


                                </ul>
                            </div>
                        )}

                        {/* {active === 7 && (
                            <div className="absolute bottom-0 left-6 w-full top-[120px]">
                                <ul className="flex gap-3 -mt-4  text-sm text-[#aca1a1]">
                                    <li>
                                        <button
                                            onClick={() => setSubActive("All Transactions")}
                                            className={`relative overflow-hidden px-3 py-1 rounded-full transition-colors ${subActive === "All Members" ? "text-white" : "hover:bg-[#2a2727]"}`}
                                        >
                                            {subActive === "All Transactions" && (
                                                <motion.div layoutId="submenu-bg-7" className="absolute inset-0 bg-[#3d3a3a] rounded-full" transition={{ type: "spring", stiffness: 200, damping: 40 }} />
                                            )}
                                            <div className="flex items-center gap-2 relative z-10">
                                                <FaCircle className="size-2 text-red-800" />
                                                All Transactions
                                            </div>
                                        </button>
                                    </li>

                                    <li>
                                        <button
                                            onClick={() => setSubActive("Pending Payments")}
                                            className={`relative overflow-hidden px-3 py-1 rounded-full transition-colors ${subActive === "Active Members" ? "text-white" : "hover:bg-[#2a2727]"}`}
                                        >
                                            {subActive === "Pending Payments" && (
                                                <motion.div layoutId="submenu-bg-7" className="absolute inset-0 bg-[#3d3a3a] rounded-full" transition={{ type: "spring", stiffness: 200, damping: 40 }} />
                                            )}
                                            <div className="flex items-center gap-2 relative z-10">
                                                <FaCircle className="size-2 text-teal-600" />
                                                Pending Payments
                                            </div>
                                        </button>
                                    </li>

                                    <li>
                                        <button
                                            onClick={() => setSubActive("Completed Payments")}
                                            className={`relative overflow-hidden px-3 py-1 rounded-full transition-colors ${subActive === "Inactive Members" ? "text-white" : "hover:bg-[#2a2727]"}`}
                                        >
                                            {subActive === "Completed Payments" && (
                                                <motion.div layoutId="submenu-bg-7" className="absolute inset-0 bg-[#3d3a3a] rounded-full" transition={{ type: "spring", stiffness: 200, damping: 40 }} />
                                            )}
                                            <div className="flex items-center gap-2 relative z-10">
                                                <FaCircle className="size-2 text-[#cbb594]" />
                                                Completed Payments
                                            </div>
                                        </button>
                                    </li>

                                    <li>
                                        <button
                                            onClick={() => setSubActive("Subscriptions")}
                                            className={`relative overflow-hidden px-3 py-1 rounded-full transition-colors ${subActive === "Attendance" ? "text-white" : "hover:bg-[#2a2727]"}`}
                                        >
                                            {subActive === "Subscriptions" && (
                                                <motion.div layoutId="submenu-bg-7" className="absolute inset-0 bg-[#3d3a3a] rounded-full" transition={{ type: "spring", stiffness: 200, damping: 40 }} />
                                            )}
                                            <div className="flex items-center gap-2 relative z-10">
                                                <FaCircle className="size-2 text-blue-600" />
                                                Subscriptions
                                            </div>
                                        </button>
                                    </li>
                                </ul>
                            </div>
                        )}
                        {active === 8 && (
                            <div className="absolute bottom-0 left-6 w-full top-[120px]">
                                <ul className="flex gap-3 -mt-4  text-sm text-[#aca1a1]">
                                    <li>
                                        <button
                                            onClick={() => setSubActive("All Members")}
                                            className={`relative overflow-hidden px-3 py-1 rounded-full transition-colors ${subActive === "All Members" ? "text-white" : "hover:bg-[#2a2727]"}`}
                                        >
                                            {subActive === "All Members" && (
                                                <motion.div layoutId="submenu-bg-8" className="absolute inset-0 bg-[#3d3a3a] rounded-full" transition={{ type: "spring", stiffness: 200, damping: 40 }} />
                                            )}
                                            <div className="flex items-center gap-2 relative z-10">
                                                <FaCircle className="size-2 text-red-800" />
                                                All Transactions
                                            </div>
                                        </button>
                                    </li>

                                    <li>
                                        <button
                                            onClick={() => setSubActive("Active Members")}
                                            className={`relative overflow-hidden px-3 py-1 rounded-full transition-colors ${subActive === "Active Members" ? "text-white" : "hover:bg-[#2a2727]"}`}
                                        >
                                            {subActive === "Active Members" && (
                                                <motion.div layoutId="submenu-bg-8" className="absolute inset-0 bg-[#3d3a3a] rounded-full" transition={{ type: "spring", stiffness: 200, damping: 40 }} />
                                            )}
                                            <div className="flex items-center gap-2 relative z-10">
                                                <FaCircle className="size-2 text-teal-600" />
                                                Pending Payments
                                            </div>
                                        </button>
                                    </li>

                                    <li>
                                        <button
                                            onClick={() => setSubActive("Inactive Members")}
                                            className={`relative overflow-hidden px-3 py-1 rounded-full transition-colors ${subActive === "Inactive Members" ? "text-white" : "hover:bg-[#2a2727]"}`}
                                        >
                                            {subActive === "Inactive Members" && (
                                                <motion.div layoutId="submenu-bg-8" className="absolute inset-0 bg-[#3d3a3a] rounded-full" transition={{ type: "spring", stiffness: 200, damping: 40 }} />
                                            )}
                                            <div className="flex items-center gap-2 relative z-10">
                                                <FaCircle className="size-2 text-[#cbb594]" />
                                                Completed Payments
                                            </div>
                                        </button>
                                    </li>

                                    <li>
                                        <button
                                            onClick={() => setSubActive("Attendance")}
                                            className={`relative overflow-hidden px-3 py-1 rounded-full transition-colors ${subActive === "Attendance" ? "text-white" : "hover:bg-[#2a2727]"}`}
                                        >
                                            {subActive === "Attendance" && (
                                                <motion.div layoutId="submenu-bg-8" className="absolute inset-0 bg-[#3d3a3a] rounded-full" transition={{ type: "spring", stiffness: 200, damping: 40 }} />
                                            )}
                                            <div className="flex items-center gap-2 relative z-10">
                                                <FaCircle className="size-2 text-blue-600" />
                                                Subscriptions
                                            </div>
                                        </button>
                                    </li>
                                </ul>
                            </div>
                        )} */}

                    </div>
                </div>
            </div>
        </>
    );
};

export default Topbar;
