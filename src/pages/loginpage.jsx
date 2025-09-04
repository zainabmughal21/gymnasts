import { useState, useContext, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Header from "../components/header";
import axios from "axios";
import { AuthContext } from "../components/authcontext";

const LoginPage = () => {
    const [data, setData] = useState("");
    const [userId , setuserId] =useState(null)
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
  useEffect(() => {
    const id = localStorage.getItem("user_id")
    setuserId(id)
  },[])


    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:5000/signup/login", formData);
            alert(res.data.message);
            const token = res.data.token ;
            localStorage.setItem("token" , token);
            console.log("token :" , token);
            
    



            const { user } = res.data; // ✅ user destructure
            login(token); // token ko AuthContext me save karo
            localStorage.setItem("user_id" , res.data.user.id);
            console.log("user id after login",res.data.user.id);
            
            // Redirect based on role
            if (user.role === "admin") {
                navigate(`/admindashboard/${user.id}`);
            } else if (user.role === "trainer") {
                navigate(`/admindashboard/${user.id}`);
            } else if (user.role === "member") {
                navigate("/memberdashboard");
            } else {
                navigate("/unauthorized");
            }
        } catch (error) {
            console.error("Login failed", error);
        }
    };
    return (
        <>
            <Header />
            <div className="bg-gray-100 flex justify-center py-8">
                <form onSubmit={handleSubmit} className="flex flex-col items-center">
                    <div className="w-[500px] h-[600px] border rounded-xl shadow-lg bg-white">
                        <div>
                            <h1 className="text-2xl text-center text-gray-600 font-bold mt-16">Welcome Back!</h1>
                        </div>
                        <div className="mt-16">
                            <label className="font-semibold text-gray-600 -ml-[350px]  my-0.5 block">Email</label>
                            <div>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter Email "
                                    onChange={handleChange}
                                    value={formData.email}
                                    className="border-2 rounded-xl border-gray-200 text-gray-800 w-[400px] h-11 p-3 mb-3" />
                            </div>
                            <label className="font-semibold text-gray-600 -ml-[320px] my-1 block">Password</label>
                            <div>
                                <input
                                    type="password"
                                    placeholder="password"
                                    name="password"
                                    onChange={handleChange}
                                    value={formData.password}
                                    className="border-2 rounded-xl border-gray-200 text-gray-800 w-[400px] h-11 p-3" />
                            </div>

                            <button
                                type="submit"
                                className="bg-black border-2 text-lg border-transparent text-white text-centre w-[400px] h-11 rounded-xl  hover:rounded-full mt-10 mb-4"
                            >
                                Sign in
                            </button>

                            <div className="flex items-center my-4 ml-[135px]">
                                <div className="w-24 border-t border-gray-300"></div>
                                <span className="px-3 text-gray-500 text-sm">OR</span>
                                <div className="w-24 border-t border-gray-300"></div>
                            </div>
                            <div className="flex gap-4 mt-3 ml-40">
                                {/* Social Login Icons */}
                                <div>
                                    <a href="https://accounts.google.com/signup" target="_blank" rel="noopener noreferrer">
                                        <div className="w-9 h-9 rounded-full bg-white border shadow hover:shadow-md transition flex items-center justify-center">
                                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                                                {[
                                                    { d: 'M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z', fill: '#4285F4' },
                                                    { d: 'M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z', fill: '#34A853' },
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
                        <p className="mt-5 text-sm ml-6">
                            Don't have an account?{" "}
                            <Link
                                to="/signuppage"
                                className="text-blue-600 hover:font-semibold hover:underline">
                                Signup
                            </Link>
                        </p>
                    </div>
                </form>
            </div>
        </>
    );
};

export default LoginPage;
