import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, Lock, UserPen, User } from "lucide-react";
import Header from "../components/header";
import axios from "axios";





const SignUp = () => {
    const [signup, setSignup] = useState("");
    const [formData, setFormData] = useState({
        firstname: "",
        lastname: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:5000/signup/user", formData);
            alert(res.data.message);
            console.log("User created:", res.data.user);
        } catch (err) {
            alert(err.response?.data?.message || "Signup failed");
        }
    };



    return (
        <>
            <Header />

            <div className="bg-gray-100 h-screen flex justify-center py-4">
                <form onSubmit={handleSubmit} className="flex flex-col items-center">
                    <div className="w-[590px]  border rounded-xl shadow-lg bg-white">
                        <div>
                            <h1 className="text-2xl text-center  text-gray-600 font-bold mt-12">Create Account</h1>

                        </div>
                        <div className="mt-12">

                            <div className="flex gap-[175px] ml-20 text-[12px] font-semibold text-gray-700 -mt-2 ">
                                <label>
                                    Firstname <span className="text-red-500">*</span>
                                </label>
                                <label>
                                    Lastname <span className="text-red-500">*</span>
                                </label>
                            </div>
                            <div className="flex gap-4 ml-16">

                                {/* <UserPen className="size-4 text-gray-400 absolute ml-3 mt-[12px]" /> */}
                                <input

                                    type="firstname"
                                    name="firstname"
                                    placeholder=""
                                    onChange={handleChange}
                                    value={formData.firstname}
                                    className="w-[220px] font-semibold max-w-sm px-[34px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent hover:border-gray-300 relative"
                                />

                                {/* <User className="size-4 text-gray-400 absolute ml-[352px] mt-[12px]" /> */}
                                <input
                                    type="lastname"
                                    name="lastname"
                                    placeholder=""
                                    onChange={handleChange}
                                    value={formData.lastname}
                                    className="w-[220px]  font-semibold max-w-sm px-[30px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent relative"
                                />
                            </div>

                            {/* <Mail className="size-4 text-gray-400 absolute ml-[68px] mt-[13px]" /> */}
                            <label className="flex text-start ml-20 text-[13px] text-gray-700 -mb-5 font-semibold">
                                Email <span className="text-red-500">*</span>
                            </label><br />
                            <input
                                type="email"
                                placeholder=""
                                onChange={handleChange}
                                value={formData.email}
                                name="email"
                                className="w-[456px]  px-[34px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent relative"
                            />
                            {/* <Phone className="size-4 text-gray-400 absolute ml-[68px] mt-[13px]" />
                        <input
                            type="tel"
                            placeholder="Phone Number"

                            name="phonenumber"
                            className="w-full max-w-sm px-[34px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent relative"
                        /> */}
                            {/* <Lock className="size-4 text-gray-400 absolute ml-[68px] mt-[13px]" /> */}
                            <label className="flex text-start ml-20 text-[13px] text-gray-700 -mb-5 font-semibold">
                                Password <span className="text-red-500">*</span>
                            </label><br />
                            <input
                                type="password"
                                placeholder=""
                                onChange={handleChange}
                                value={formData.password}
                                name="password"
                                className="w-[456px] px-[34px] py-2 border border-gray-300 rounded-xl mb-3 bg-transparent relative"
                            />
                            {/* <Lock className="size-4 text-gray-400 absolute ml-[68px] mt-[13px]" /> */}
                            <label className="flex text-start ml-20 text-[13px] text-gray-700 -mb-5 font-semibold">
                                Confirm Password <span className="text-red-500">*</span>
                            </label><br />
                            <input
                                type="confirmPassword"
                                placeholder=""
                                onChange={handleChange}
                                value={formData.confirmPassword}
                                name="confirmPassword"
                                className="w-[456px]  px-[34px] py-2 border border-gray-300 rounded-xl mb-3  bg-transparent relative"
                            />



                            <button
                                type="submit"
                                className="bg-black border-2 text-lg border-transparent text-white text-centre w-[400px] h-11 rounded-xl  hover:rounded-full mt-10 mb-4"
                            >Sign up</button>

                            <div className="flex  my-4 justify-center">
                                <div className="w-24 border-t border-gray-300"></div>
                                <span className="px-3 text-gray-500 text-sm justify-center">OR</span>
                                <div className="w-24 border-t border-gray-300"></div>
                            </div>
                            <div className="flex gap-4 mt-3  justify-center">
                                <div>
                                    <a href="https://accounts.google.com/signup" target="_blank" rel="noopener noreferrer">
                                        <div className="w-9 h-9 rounded-full bg-white border shadow hover:shadow-md transition flex items-center justify-center">
                                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                                                {[
                                                    { d: 'M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z', fill: '#4285F4' }, { d: 'M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z', fill: '#34A853' },
                                                    { d: 'M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z', fill: '#FBBC05' },
                                                    { d: 'M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z', fill: '#EA4335' }
                                                ].map((p, i) => (
                                                    <path key={i} d={p.d} fill={p.fill} />
                                                ))}
                                            </svg>
                                        </div>
                                    </a>

                                </div>
                                <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer">
                                    <div className="w-9 h-9 rounded-full bg-white border shadow hover:shadow-md transition flex items-center justify-center">
                                        <svg className="w-4 h-4" viewBox="0 0 24 24">
                                            <path
                                                fill="#1877F2"
                                                d="M22.675 0h-21.35C.594 0 0 .593 0 1.326v21.348C0 23.407.593 24 1.325 
                24h11.495v-9.294H9.692v-3.622h3.128V8.413c0-3.1 
                1.893-4.788 4.659-4.788 1.325 0 2.464.099 
                2.797.143v3.24l-1.919.001c-1.504 
                0-1.796.716-1.796 1.765v2.313h3.587l-.467 
                3.622h-3.12V24h6.116C23.407 24 24 
                23.407 24 22.674V1.326C24 .593 23.407 0 22.675 0z"
                                            />
                                        </svg>
                                    </div>
                                </a>
                                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                                    <div className="w-9 h-9 rounded-full bg-white border shadow hover:shadow-md transition flex items-center justify-center">
                                        <svg className="w-4 h-4" viewBox="0 0 24 24">
                                            <path
                                                fill="#1DA1F2"
                                                d="M23.954 4.569c-.885.392-1.83.656-2.825.775 
                1.014-.611 1.794-1.574 2.163-2.724-.951.564-2.005.974-3.127 
                1.195-.897-.959-2.178-1.555-3.594-1.555-2.717 
                0-4.92 2.203-4.92 4.917 0 .39.045.765.127 
                1.124-4.087-.205-7.713-2.164-10.141-5.144-.422.722-.666 
                1.561-.666 2.475 0 1.708.87 3.216 2.188 
                4.099-.807-.026-1.566-.248-2.229-.616v.061c0 
                2.385 1.693 4.374 3.946 4.827-.413.111-.849.171-1.296.171-.314 
                0-.615-.03-.916-.086.631 1.953 2.445 3.376 4.6 
                3.419-1.68 1.319-3.809 2.105-6.102 2.105-.39 
                0-.779-.023-1.17-.067 2.189 1.402 4.768 
                2.217 7.548 2.217 9.051 0 14-7.496 
                14-13.986 0-.21 0-.42-.015-.63.961-.689 
                1.8-1.56 2.46-2.548l-.047-.02z"
                                            />
                                        </svg>
                                    </div>
                                </a>
                                <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">
                                    <div className="w-9 h-9 rounded-full bg-white border shadow hover:shadow-md transition flex items-center justify-center">
                                        <svg className="w-4 h-4" viewBox="0 0 24 24">
                                            <path
                                                fill="#0077B5"
                                                d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 
                0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 
                1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 
                4.267 5.455v6.286zM5.337 7.433c-1.144 
                0-2.063-.926-2.063-2.065 0-1.138.92-2.063 
                2.063-2.063 1.14 0 2.064.925 2.064 
                2.063 0 1.139-.925 2.065-2.064 
                2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 
                0H1.771C.792 0 0 .774 0 1.729v20.542C0 
                23.227.792 24 1.771 24h20.451C23.2 24 24 
                23.227 24 22.271V1.729C24 .774 23.2 0 22.222 
                0h.003z"
                                            />
                                        </svg>
                                    </div>
                                </a>
                            </div>

                        </div>
                        <p className="mt-5 text-sm justify-center">
                            Already have an account?{" "}
                            <Link
                                to="/loginpage"
                                className="text-blue-600 hover:font-semibold hover:underline">
                                login
                            </Link>
                        </p>
                    </div>
                </form>
            </div>
        </>
    );
};
export default SignUp;
