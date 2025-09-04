import React from "react";
import { CiDumbbell } from "react-icons/ci";
import { BiDumbbell } from "react-icons/bi";
import { FaDumbbell } from "react-icons/fa";
import { Link } from "react-router-dom";
import { Mail, Phone, Lock, UserPen, User, MapPin, LocateIcon } from "lucide-react";
import { MdMyLocation } from "react-icons/md";
import { LiaWeightSolid } from "react-icons/lia";
import { GiWeightLiftingUp } from "react-icons/gi";
import { MdOutlineLocalPhone } from "react-icons/md";


const Register = () => {



    return (
        <>
            <div className="bg-gray-100 flex justify-center py-8">
                <div className="w-[800px] h-[2100px] border rounded-xl shadow-lg bg-white">
                    <div>
                        <CiDumbbell
                            className="text-gray-700 size-24 ml-[350px] mt-14" />
                        <h1 className="text-3xl text-center text-gray-700 font-bold mt-2 font-oswald">Registration Form!</h1>
                        <p className="text-sm text-center text-gray-700 font-medium  mt-2 font-oswald"> Start Your fitness jouney today! fill out the form to register</p>
                        <h1 className="text-xl text-start text-gray-700 font-semibold mt-20 -ml-96 relative  font-oswald inline-block">
                            Personal Information
                            <span className="text-red-500 absolute top-0 right-[-10px]">*</span>
                        </h1>

                        <div class="w-[680px] h-px bg-gray-300 mt-4 ml-16 shadow-none " />
                        <div>
                            <div className="mt-12">
                                <div className="flex gap-[285px] ml-24 text-[12px] font-semibold text-gray-700 -mt-2 ">
                                    <label>Firstname</label>
                                    <label>Lastname</label>
                                </div>
                                <div className="flex gap-8 ml-20">

                                    {/* <UserPen className="size-4 text-gray-400 absolute ml-3 mt-[12px]" /> */}
                                    <input

                                        type="text"
                                        name="firstname"
                                        placeholder=""

                                        className="w-[310px] font-semibold max-w-sm px-[34px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent hover:border-gray-300 relative"
                                    />

                                    {/* <User className="size-4 text-gray-400 absolute ml-[352px] mt-[12px]" /> */}
                                    <input
                                        type="text"
                                        name="lastname"
                                        placeholder=""

                                        className="w-[310px]  font-semibold max-w-sm px-[30px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent relative"
                                    />
                                </div>
                                <div className="mt-6">
                                    <div className="flex gap-[308px] ml-24 text-[12px] text-gray-700 -mt-2 font-semibold">
                                        <label>Email</label>
                                        <label>Date Of Birth</label>
                                    </div>
                                    <div className="flex gap-8 ml-20">

                                        {/* <Mail className="size-4 text-gray-400 absolute ml-3 mt-[12px]" /> */}
                                        <input

                                            type="Email"
                                            name="Email"
                                            placeholder=""

                                            className="w-[310px] font-oswald max-w-sm px-[34px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent hover:border-gray-300 relative"
                                        />

                                        {/* <User className="size-4 text-gray-400 absolute ml-[352px] mt-[12px]" /> */}
                                        <input
                                            type="date"
                                            name="dob"
                                            className="w-[310px] font-oswald max-w-sm px-[10px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent relative text-gray-400"
                                            placeholder=""
                                        />
                                    </div>
                                </div>
                                <div className="mt-6">
                                    <div className="flex gap-[280px] ml-24 text-[12px] text-gray-700 -mt-2 font-semibold">
                                        <label>Password</label>
                                        <label>Confirm Password</label>
                                    </div>
                                    <div className="flex gap-8 ml-20">

                                        {/* <Lock className="size-4 text-gray-400 absolute ml-3 mt-[12px]" /> */}
                                        <input

                                            type="Password"
                                            name="Password"
                                            placeholder=""

                                            className="w-[310px] font-oswald max-w-sm px-[34px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent hover:border-gray-300 relative"
                                        />

                                        {/* <Lock className="size-4 text-gray-400 absolute ml-[352px] mt-[12px] " /> */}
                                        <input
                                            type="password"
                                            name="password"
                                            placeholder=""

                                            className="w-[310px]   font-oswald max-w-sm px-[30px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent relative"
                                        />
                                    </div>
                                </div>
                                <div className="mt-8 ml-20 gap-44">

                                    <label className="flex gap-[308px] ml-4 text-[13px] text-gray-700 -mt-2 font-semibold">
                                        Gender
                                    </label>
                                    <div className="flex items-center gap-44 ml-8 my-3">
                                        <label className="flex items-center gap-2">
                                            <input
                                                type="radio"
                                                name="gender"
                                                value="male"
                                                className="w-4 h-4 accent-blue-500"
                                            />
                                            <span className="text-gray-600">Male</span>
                                        </label>

                                        <label className="flex items-center gap-2">
                                            <input
                                                type="radio"
                                                name="gender"
                                                value="female"
                                                className="w-4 h-4 accent-pink-500"
                                            />
                                            <span className="text-gray-600">Female</span>
                                        </label>

                                        <label className="flex items-center gap-2">
                                            <input
                                                type="radio"
                                                name="gender"
                                                value="other"
                                                className="w-4 h-4 accent-purple-500"
                                            />
                                            <span className="text-gray-600">Other</span>
                                        </label>
                                    </div>
                                </div>
                                {/*  */}

                                <div className="mt-4">
                                    <label className="flex gap-[308px] ml-24 text-[13px] text-gray-700 mt-8 font-semibold" htmlFor="">Address</label>
                                    {/* <MdMyLocation className="size-4 text-gray-400 absolute ml-[95px] mt-[14px]" /> */}
                                    <input
                                        type="text"
                                        placeholder=""

                                        name="text"
                                        className="w-[650px] ml-4 px-[34px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent relative"
                                    />

                                </div>
                                {/* <div className="mt-4">
                                    <label className="flex gap-[308px] ml-24 text-[13px] text-gray-700 -mt-2 font-semibold" htmlFor="">Address line 2</label>
                                    
                                    <input
                                        type="text"
                                        placeholder=""

                                        name="password"
                                        className="w-[650px] ml-4 px-[34px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent relative"
                                    />

                                </div> */}
                                <div className="mt-6">
                                    <div className="flex gap-[316px] ml-24 text-[12px] text-gray-700 -mt-2 font-semibold">
                                        <label>City</label>
                                        <label>Phone number</label>
                                    </div>
                                    <div className="flex gap-8 ml-20">

                                        {/* <LocateIcon className="size-4 text-gray-400 absolute ml-3 mt-[12px]" /> */}
                                        <input

                                            type="text"
                                            name="city"
                                            placeholder=""

                                            className="w-[310px] font-oswald max-w-sm px-[34px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent hover:border-gray-300 relative"
                                        />

                                        {/* <LocateIcon className="size-4 text-gray-400 absolute ml-[352px] mt-[12px]" /> */}
                                        <input
                                            type="number"
                                            name="number"
                                            className="w-[310px] font-oswald max-w-sm px-[30px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent relative text-gray-400"
                                            placeholder=""
                                        />
                                    </div>
                                </div>
                                <div className="mt-6">
                                    <div className="flex gap-[255px] ml-24 text-[12px] text-gray-700 -mt-2 font-semibold">
                                        <label>Current Weight </label>
                                        <label>Goal Weight</label>
                                    </div>
                                    <div className="flex gap-8 ml-20">

                                        {/* <LiaWeightSolid className="size-4 text-gray-400 absolute ml-3 mt-[12px]" /> */}
                                        <input

                                            type="integer"
                                            name="weight"
                                            placeholder=""

                                            className="w-[310px] font-oswald max-w-sm px-[34px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent hover:border-gray-300 relative"
                                        />

                                        {/* <GiWeightLiftingUp className="size-4 text-gray-400 absolute ml-[352px] mt-[12px]" /> */}
                                        <input
                                            type="integer"
                                            name="weight"
                                            className="w-[310px] font-oswald max-w-sm px-[30px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent relative text-gray-400"
                                            placeholder=""
                                        />
                                    </div>
                                </div>
                                {/* <div>
                                    <h1 className="text-xl text-start text-gray-700 font-semibold mt-16 -ml-[420px] relative  font-oswald inline-block">
                                        Contact Information
                                        <span className="text-red-500 absolute top-0 right-[-10px]">*</span>
                                    </h1>
                                    <div class="w-[680px] h-px bg-gray-300 mt-4 ml-16 shadow-none " />
                                    <div className="mt-16">
                                        <div className="flex gap-[260px] ml-24 text-[12px] text-gray-700 -mt-2 font-semibold">
                                            <label>Contact Name </label>
                                            <label>Phone</label>
                                        </div>
                                        <div className="flex gap-8 ml-20">


                                            <input

                                                type="text"
                                                name="name"
                                                placeholder=""

                                                className="w-[310px] font-oswald max-w-sm px-[34px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent hover:border-gray-300 relative"
                                            />


                                            <input
                                                type="number"
                                                name="number"
                                                className="w-[310px] font-oswald max-w-sm px-[30px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent relative text-gray-400"
                                                placeholder=""
                                            />
                                        </div>
                                        <div className="flex gap-[234px] ml-24 text-[12px] text-gray-700 mt-6 font-semibold">
                                            <label>Emergency contact</label>
                                            <label>Emergency contact number</label>
                                        </div>
                                        <div className="flex gap-8 ml-20">


                                            <input

                                                type="text"
                                                name="name"
                                                placeholder=""

                                                className="w-[310px] font-oswald max-w-sm px-[34px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent hover:border-gray-300 relative"
                                            />


                                            <input
                                                type="number"
                                                name="number"
                                                className="w-[310px] font-oswald max-w-sm px-[30px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent relative text-gray-400"
                                                placeholder=""
                                            />
                                        </div>

                                    </div>
                                </div> */}
                                <div>
                                    <h1 className="text-xl text-start text-gray-700 font-semibold mt-16 -ml-[420px] relative  font-oswald inline-block">
                                        Medical Information
                                        <span className="text-red-500 absolute top-0 right-[-10px]">*</span>
                                    </h1>
                                    <div class="w-[680px] h-px bg-gray-300 mt-4 ml-16 shadow-none " />
                                    <div className="mt-8 ml-20 gap-44">

                                        <label className="flex gap-[308px] ml-4 text-[13px] text-gray-700 -mt-2 font-semibold">
                                            Do you have any medical conditions and allergies?
                                        </label>
                                        <div className="flex items-center gap-44 ml-8 my-3">
                                            <label className="flex items-center gap-2">
                                                <input
                                                    type="radio"
                                                    name="gender"
                                                    value="male"
                                                    className="w-4 h-4 accent-black"
                                                />
                                                <span className="text-gray-600">Yes</span>
                                            </label>

                                            <label className="flex items-center gap-2">
                                                <input
                                                    type="radio"
                                                    name="gender"
                                                    value="female"
                                                    className="w-4 h-4 accent-black"
                                                />
                                                <span className="text-gray-600">No</span>
                                            </label>


                                        </div>
                                        <div className="">
                                            <label className="flex gap-[308px] text-[13px] text-gray-700 mt-8 font-semibold" htmlFor="">If yes, provide details</label>

                                            <input
                                                type="text"
                                                placeholder="write.."

                                                name="text"
                                                className="w-[650px] h-28 -ml-20 pb-20 p-2 border border-gray-300 rounded-xl mb-3 bg-transparent relative"
                                            />
                                        </div>


                                    </div>
                                </div>
                                <div>
                                    <h1 className="text-xl text-start text-gray-700 font-semibold mt-16 -ml-[390px] relative  font-oswald inline-block">
                                        Membership Information
                                        <span className="text-red-500 absolute top-0 right-[-10px]">*</span>
                                    </h1>
                                    <div class="w-[680px] h-px bg-gray-300 mt-4 ml-16 shadow-none " />
                                    <div className="ml-20">
                                        <label className="flex gap-[308px] ml-4 text-[13px] text-gray-700 mt-8 font-semibold">
                                            choose Membership Type
                                        </label>
                                        <div className="flex items-center gap-40 ml-8 my-3">
                                            <label className="flex items-center gap-2">
                                                <input
                                                    type="radio"
                                                    name="gender"
                                                    value="male"
                                                    className="w-4 h-4 accent-black"
                                                />
                                                <span className="text-gray-600">Monthly</span>
                                            </label>

                                            <label className="flex items-center gap-2">
                                                <input
                                                    type="radio"
                                                    name="gender"
                                                    value="female"
                                                    className="w-4 h-4 accent-black"
                                                />
                                                <span className="text-gray-600">Day pass</span>
                                            </label>
                                            <label className="flex items-center gap-2">
                                                <input
                                                    type="radio"
                                                    name="gender"
                                                    value="female"
                                                    className="w-4 h-4 accent-black"
                                                />
                                                <span className="text-gray-600">Trial</span>
                                            </label>


                                        </div>
                                    </div>
                                    <div className="ml-20">
                                        <label className="flex gap-[308px] ml-4 text-[13px] text-gray-700 mt-8 font-semibold">
                                            preffered trainer
                                        </label>
                                        <div className="flex items-center gap-40 ml-8 my-3">
                                            <label className="flex items-center gap-2">
                                                <input
                                                    type="radio"
                                                    name="gender"
                                                    value="male"
                                                    className="w-4 h-4 accent-black"
                                                />
                                                <span className="text-gray-600">Male</span>
                                            </label>

                                            <label className="flex items-center gap-2">
                                                <input
                                                    type="radio"
                                                    name="gender"
                                                    value="female"
                                                    className="w-4 h-4 accent-black"
                                                />
                                                <span className="text-gray-600">Female</span>
                                            </label>
                                            <label className="flex items-center gap-2">
                                                <input
                                                    type="radio"
                                                    name="gender"
                                                    value="female"
                                                    className="w-4 h-4 accent-black"
                                                />
                                                <span className="text-gray-600">koi bhi chalega</span>
                                            </label>


                                        </div>
                                    </div>

                                </div>

                                <div className="mt-4">
                                    <label className="flex gap-[308px] ml-20 text-[13px] text-gray-700 mt-10 font-semibold" htmlFor="">preffered start date</label>

                                    <input
                                        type="date"
                                        name="dob"
                                        className="w-[650px] font-oswald my-1  px-[30px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent relative text-gray-400"
                                        placeholder="dd/mm/yy"
                                    />

                                </div>
                                <div className="flex items-start ml-20 my-2">
                                    <input
                                        id="terms"
                                        type="checkbox"
                                        name="TermsAgreed"


                                        className="mt-1 mr-2"
                                    />
                                    <label htmlFor="terms" className="text-sm text-gray-700">
                                        I agree to the{" "}
                                        <a
                                            href="https://yourdomain.com/terms"
                                            className="text-indigo-800 hover:underline"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Terms of Service
                                        </a>{" "}
                                        and{" "}
                                        <a
                                            href="https://yourdomain.com/privacy"
                                            className="text-indigo-800 hover:underline"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Privacy Policy
                                        </a>
                                    </label>
                                </div>
                                <div className="">
                                    <Link

                                    >
                                        <button
                                            type="submit"
                                            className="bg-black border-2 text-lg border-transparent text-white text-centre w-[650px] h-11 rounded-xl  hover:rounded-full mt-16 mb-4"
                                        >Add Member</button>
                                    </Link>
                                </div>
                            </div>


                        </div>
                    </div>

                </div>
            </div>
        </>
    );
}
export default Register;