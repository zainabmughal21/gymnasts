
import React, { useState } from "react";
import { CiDumbbell } from "react-icons/ci";
import { BiDumbbell } from "react-icons/bi";
import { FaDumbbell } from "react-icons/fa";
import { Link } from "react-router-dom";
import { Mail, Phone, Lock, UserPen, User, MapPin, LocateIcon } from "lucide-react";
import { MdMyLocation } from "react-icons/md";
import { LiaWeightSolid } from "react-icons/lia";
import { GiWeightLiftingUp } from "react-icons/gi";
import { MdOutlineLocalPhone } from "react-icons/md";
import { FaHourglassHalf } from "react-icons/fa6";
import axios from "axios";


const TrainerForm = () => {
    const [formData, setFormData] = useState({
        firstname: "",
        lastname: "",
        email: "",
        dob: "",
        password: "",
        gender: "",
        contactNo: "",
        workExperience: "",
        confirmPassword: "",
        address: "",
        trainerType: "",
        city: "",
        allergies: "",
        details: "",
        joiningDate: "",
    });
console.log("form data:",formData);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            const res = await axios.post("http://localhost:5000/signup/trainer/add", formData);
            console.log("submit form",formData);
            alert(res.data.message);
            console.log("registered Successfully", res.data.user);
            if (res.error) {
                console.error("Backend error:", res.error); // 👈 see actual error
                alert("Failed to register: " + res.error);
            } else {
                alert("Trainer registered successfully!");
            }
        } catch (err) {
            alert(err.response?.data?.message || "failed to register");
        }
    };

    return (
        <>
            <div className="bg-gray-50 flex justify-center py-8">

                <div className="w-[800px] h-[2000px] border rounded-xl shadow-lg bg-white">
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
                            <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
                                <div className="mt-12">
                                    <div className="flex gap-[285px] ml-24 text-[12px] font-semibold text-gray-700 -mt-2">
                                        <label>
                                            Firstname <span className="text-red-500">*</span>
                                        </label>
                                        <label>
                                            Lastname <span className="text-red-500">*</span>
                                        </label>
                                    </div>


                                    <div className="flex gap-8 ml-20">

                                        {/* <UserPen className="size-4 text-gray-400 absolute ml-3 mt-[12px]" /> */}
                                        <input

                                            type="firstname"
                                            name="firstname"
                                            placeholder=""
                                            value={formData.firstname}
                                            onChange={handleChange}
                                            className="w-[310px] font-semibold max-w-sm px-[34px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent hover:border-gray-300 relative"
                                        />

                                        {/* <User className="size-4 text-gray-400 absolute ml-[352px] mt-[12px]" /> */}
                                        <input
                                            type="lastname"
                                            name="lastname"
                                            placeholder=""
                                            value={formData.lastname}
                                            onChange={handleChange}
                                            className="w-[310px]  font-semibold max-w-sm px-[30px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent relative"
                                        />
                                    </div>
                                    <div className="mt-6">
                                        <div className="flex gap-[308px] ml-24 text-[12px] text-gray-700 -mt-2 font-semibold">
                                            <label>
                                                email <span className="text-red-500">*</span>
                                            </label>
                                            <label>
                                                DOB
                                            </label>
                                        </div>
                                        <div className="flex gap-8 ml-20">

                                            {/* <Mail className="size-4 text-gray-400 absolute ml-3 mt-[12px]" /> */}
                                            <input

                                                type="email"
                                                name="email"
                                                placeholder=""
                                                value={formData.email}
                                                onChange={handleChange}
                                                className="w-[310px] font-oswald max-w-sm px-[34px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent hover:border-gray-300 relative"
                                            />

                                            {/* <User className="size-4 text-gray-400 absolute ml-[352px] mt-[12px]" /> */}
                                            <input
                                                type="date"
                                                name="dob"
                                                value={formData.dob}
                                                onChange={handleChange}
                                                className="w-[310px] font-oswald max-w-sm px-[30px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent relative text-gray-400"
                                                placeholder=""
                                            />
                                        </div>
                                    </div>
                                    <div className="mt-6">
                                        <div className="flex gap-[280px] ml-24 text-[12px] text-gray-700 -mt-2 font-semibold">
                                            <label>
                                                Password<span className="text-red-500">*</span>
                                            </label>
                                            <label>
                                                Confirm Password<span className="text-red-500">*</span>
                                            </label>
                                        </div>
                                        <div className="flex gap-8 ml-20">

                                            {/* <Lock className="size-4 text-gray-400 absolute ml-3 mt-[12px]" /> */}
                                            <input

                                                type="password"
                                                name="password"
                                                placeholder=""
                                                value={formData.password}
                                                onChange={handleChange}
                                                className="w-[310px] font-oswald max-w-sm px-[34px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent hover:border-gray-300 relative"
                                            />

                                            {/* <Lock className="size-4 text-gray-400 absolute ml-[352px] mt-[12px] " /> */}
                                            <input
                                                type="password"
                                                name="confirmPassword"
                                                placeholder=""
                                                value={formData.confirmPassword}
                                                onChange={handleChange}
                                                className="w-[310px]   font-oswald max-w-sm px-[30px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent relative"
                                            />
                                        </div>
                                    </div>
                                    <div className="mt-8 ml-20 gap-44">

                                        <label className="flex gap-[308px] ml-4 text-[13px] text-gray-700 -mt-2 font-semibold">
                                            Gender<span className="text-red-500 -ml-[307px]">*</span>
                                        </label>
                                        <div className="flex items-center gap-44 ml-8 my-3">
                                            <label className="flex items-center gap-2">
                                                <input
                                                    type="radio"
                                                    name="gender"
                                                    value="Male"
                                                    checked={formData.gender === "Male"}

                                                    onChange={handleChange}
                                                    className="w-4 h-4 accent-blue-500"
                                                />
                                                <span className="text-gray-600">Male</span>
                                            </label>

                                            <label className="flex items-center gap-2">
                                                <input
                                                    type="radio"
                                                    name="gender"
                                                    value="Female"
                                                    checked={formData.gender === "Female"}
                                                    onChange={handleChange}
                                                    className="w-4 h-4 accent-pink-500"
                                                />
                                                <span className="text-gray-600">Female</span>
                                            </label>

                                            <label className="flex items-center gap-2">
                                                <input
                                                    type="radio"
                                                    name="gender"
                                                    value="Other"
                                                    checked={formData.gender === "Other"}
                                                    onChange={handleChange}
                                                    className="w-4 h-4 accent-purple-500"
                                                />
                                                <span className="text-gray-600">Other</span>
                                            </label>
                                        </div>
                                    </div>
                                    <div className="mt-16">

                                        <div className="flex gap-[310px] ml-24 text-[12px] text-gray-700 -mt-2 font-semibold">
                                            <label>trainer type </label>
                                            <label>
                                                Phone<span className="text-red-500">*</span>

                                            </label>
                                        </div>
                                        <div className="flex gap-8 ml-20">

                                            {/* <User className="size-4 text-gray-400 absolute ml-3 mt-[12px]" /> */}
                                            <input
                                                type="text"
                                                name="trainerType"
                                                value={formData.trainerType}
                                                onChange={handleChange}
                                                className="w-[310px] font-oswald max-w-sm px-[30px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent relative text-gray-400"
                                                placeholder=""
                                            />

                                            {/* <MdOutlineLocalPhone className="size-4 text-gray-400 absolute ml-[352px] mt-[12px]" /> */}
                                            <input
                                                type="number"
                                                name="contactNo"
                                                value={formData.contactNo}
                                                onChange={handleChange}
                                                className="w-[310px] font-oswald max-w-sm px-[30px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent relative text-gray-400"
                                                placeholder=""
                                            />
                                        </div>
                                    </div>
                                    {/*  */}

                                    <div className="mt-4">
                                        <label className="flex gap-[308px] ml-24 text-[13px] text-gray-700 mt-8 font-semibold" htmlFor="">Address</label>
                                        {/* <MdMyLocation className="size-4 text-gray-400 absolute ml-[95px] mt-[14px]" /> */}
                                        <input
                                            type="address"
                                            placeholder=""
                                            value={formData.address}
                                            onChange={handleChange}
                                            name="address"
                                            className="w-[650px] ml-4 px-[34px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent relative"
                                        />

                                    </div>
                                    {/* <div className="mt-4">
                                    <label className="flex gap-[308px] ml-24 text-[13px] text-gray-700 -mt-2 font-semibold" htmlFor="">Address line 2</label>
                                    <MdMyLocation className="size-4 text-gray-400 absolute ml-[95px] mt-[14px]" />
                                    <input
                                        type="text"
                                        placeholder="address line 2"

                                        name="password"
                                        className="w-[650px] ml-4 px-[34px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent relative"
                                    />

                                </div> */}
                                    <div className="mt-6">
                                        <div className="flex gap-[316px] ml-24 text-[12px] text-gray-700 -mt-2 font-semibold">
                                            <label>City</label>
                                            {/* <label>Trainer type</label> */}
                                        </div>
                                        <div className="flex gap-8 ml-20">

                                            {/* <LocateIcon className="size-4 text-gray-400 absolute ml-3 mt-[12px]" /> */}
                                            <input

                                                type="city"
                                                name="city"
                                                placeholder=""
                                                value={formData.city}
                                                onChange={handleChange}
                                                className="w-[310px] font-oswald max-w-sm px-[34px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent hover:border-gray-300 relative"
                                            />

                                            {/* <LocateIcon className="size-4 text-gray-400 absolute ml-[352px] mt-[12px]" /> */}
                                            {/* <input
                                                type="text"
                                                name="trainerType"
                                                value={formData.trainerType}
                                                onChange={handleChange}
                                                className="w-[310px] font-oswald max-w-sm px-[30px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent relative text-gray-400"
                                                placeholder=""
                                            /> */}
                                        </div>
                                    </div>
                                    {/* <div className="mt-6">
                                    <div className="flex gap-[265px] ml-24 text-[12px] text-gray-700 -mt-2 font-semibold">
                                        <label>Trainer Type </label>
                                        <label>Experience (years)</label>
                                    </div>
                                    <div className="flex gap-8 ml-20">

                                        <GiWeightLiftingUp className="size-4 text-gray-400 absolute ml-3 mt-[12px]" />
                                        <input

                                            type="text"
                                            name="weight"
                                            placeholder="General/personal/group"

                                            className="w-[310px] font-oswald max-w-sm px-[34px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent hover:border-gray-300 relative"
                                        />

                                        <FaHourglassHalf className="size-3 text-gray-400 absolute ml-[358px] mt-[15px]" />
                                        <input
                                            type="text"
                                            name="experience"
                                            className="w-[310px] font-oswald max-w-sm px-[30px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent relative text-gray-400"
                                            placeholder="goal"
                                        />
                                    </div>
                                </div> */}
                                    <div className="ml-24">
                                        <label className="flex gap-[308px] text-[13px] text-gray-700 mt-8  font-semibold" htmlFor="">Previous work experience (if any)</label>

                                        <input
                                            type="text"
                                            placeholder="write.."
                                            value={formData.workExperience}
                                            onChange={handleChange}
                                            name="workExperience"
                                            className="w-[650px] h-28 -ml-20 pb-20 p-2 border border-gray-300 rounded-xl mb-3 bg-transparent relative"
                                        />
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

                                            <User className="size-4 text-gray-400 absolute ml-3 mt-[12px]" />
                                            <input

                                                type="text"
                                                name="name"
                                                placeholder="name"

                                                className="w-[310px] font-oswald max-w-sm px-[34px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent hover:border-gray-300 relative"
                                            />

                                            <MdOutlineLocalPhone className="size-4 text-gray-400 absolute ml-[352px] mt-[12px]" />
                                            <input
                                                type="number"
                                                name="number"
                                                className="w-[310px] font-oswald max-w-sm px-[30px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent relative text-gray-400"
                                                placeholder="contact number"
                                            />
                                        </div>
                                        <div className="flex gap-[234px] ml-24 text-[12px] text-gray-700 mt-6 font-semibold">
                                            <label>Emergency contact</label>
                                            <label>Emergency contact number</label>
                                        </div>
                                        <div className="flex gap-8 ml-20">

                                            <User className="size-4 text-gray-400 absolute ml-3 mt-[12px]" />
                                            <input

                                                type="text"
                                                name="name"
                                                placeholder="name"

                                                className="w-[310px] font-oswald max-w-sm px-[34px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent hover:border-gray-300 relative"
                                            />

                                            <MdOutlineLocalPhone className="size-4 text-gray-400 absolute ml-[352px] mt-[12px]" />
                                            <input
                                                type="number"
                                                name="number"
                                                className="w-[310px] font-oswald max-w-sm px-[30px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent relative text-gray-400"
                                                placeholder="contact number"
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
                                                        name="allergies"
                                                        value="true"
                                                        checked={formData.allergies === true}
                                                        onChange={(e) =>
                                                            setFormData({ ...formData, allergies: e.target.value === "true" })
                                                        }

                                                        className="w-4 h-4 accent-black"
                                                    />
                                                    <span className="text-gray-600">Yes</span>
                                                </label>

                                                <label className="flex items-center gap-2">
                                                    <input
                                                        type="radio"
                                                        name="allergies"
                                                        value="false"   // ✅ set value explicitly
                                                        checked={formData.allergies === false}
                                                        onChange={(e) =>
                                                            setFormData({ ...formData, allergies: e.target.value === "true" })
                                                        }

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
                                                    value={formData.details}
                                                    onChange={handleChange}
                                                    name="details"
                                                    className="w-[650px] h-28 -ml-20 pb-20 p-2 border border-gray-300 rounded-xl mb-3 bg-transparent relative"
                                                />
                                            </div>


                                        </div>
                                    </div>
                                    {/* <div>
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
                                   

                                </div> */}

                                    <div className="mt-4">
                                        <label className="flex gap-[308px] ml-20 text-[13px] text-gray-700 mt-10 font-semibold" htmlFor="">joining date</label>

                                        <input
                                            type="date"
                                            name="joiningDate"
                                            value={formData.joiningDate}
                                            onChange={handleChange}
                                            className="w-[650px] font-oswald my-1  px-[30px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent relative text-gray-400"
                                            placeholder="dd/mm/yy"
                                        />

                                    </div>
                                    <div className="flex items-start ml-20 my-2">
                                        {/* <input
                                            id="terms"
                                            type="checkbox"
                                            name="TermsAgreed"


                                            className="mt-1 mr-2"
                                        /> */}
                                        {/* <label htmlFor="terms" className="text-sm text-gray-700">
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
                                        </label> */}
                                    </div>


                                    <button
                                        type="submit"
                                        className="bg-black border-2 text-lg border-transparent text-white text-centre w-[650px] h-11 rounded-xl  hover:rounded-full mt-16 mb-4"
                                    >Add Trainer</button>

                                </div>

                            </form>
                        </div>
                    </div>

                </div>

            </div >
        </>
    );
}
export default TrainerForm;