import React, { useState } from "react";
import { motion } from "framer-motion";

const Bear = ({ focus }) => {
  return (
    <div className="flex justify-center mb-6">
      <div className="relative w-44 h-44 flex items-center justify-center">
        {/* Bear Head */}
        <svg
          width="180"
          height="180"
          viewBox="0 0 200 200"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Ears */}
          <circle cx="50" cy="60" r="28" fill="#A0522D" />
          <circle cx="150" cy="60" r="28" fill="#A0522D" />

          {/* Head */}
          <circle cx="100" cy="100" r="80" fill="#D2B48C" stroke="#8B5A2B" strokeWidth="3" />

          {/* Cheeks */}
          <circle cx="65" cy="120" r="12" fill="#F4A6A6" />
          <circle cx="135" cy="120" r="12" fill="#F4A6A6" />

          {/* Snout */}
          <ellipse cx="100" cy="130" rx="40" ry="30" fill="#F5DEB3" />
          {/* Nose */}
          <circle cx="100" cy="120" r="10" fill="#000" />
          {/* Mouth */}
          <path d="M90 140 Q100 150 110 140" stroke="black" strokeWidth="3" fill="transparent" />
        </svg>

        {/* Eyes (whites + pupils) */}
        <div className="absolute top-20 left-20 w-8 h-8 bg-white rounded-full border border-gray-700"></div>
        <motion.div
          animate={{
            x: focus === "email" ? -3 : focus === "name" ? 3 : 0,
            y: focus === "password" ? 2 : 0,
          }}
          className="absolute top-20 left-20 w-4 h-4 bg-black rounded-full"
        />
        <div className="absolute top-20 right-20 w-8 h-8 bg-white rounded-full border border-gray-700"></div>
        <motion.div
          animate={{
            x: focus === "email" ? 3 : focus === "name" ? -3 : 0,
            y: focus === "password" ? 2 : 0,
          }}
          className="absolute top-20 right-20 w-4 h-4 bg-black rounded-full"
        />

        {/* Hands (separated paws) */}
        <motion.div
          animate={{ y: focus === "password" ? -50 : 0 }}
          className="absolute bottom-4 left-10 w-14 h-14 bg-[#A0522D] rounded-full border-2 border-[#8B5A2B]"
        />
        <motion.div
          animate={{ y: focus === "password" ? -50 : 0 }}
          className="absolute bottom-4 right-10 w-14 h-14 bg-[#A0522D] rounded-full border-2 border-[#8B5A2B]"
        />
      </div>
    </div>
  );
};

const AuthForm = () => {
  const [focus, setFocus] = useState("");

  return (
    <div className="flex items-center justify-center min-h-screen bg-pink-100">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-pink-200">
        {/* Bear mascot */}
        <Bear focus={focus} />

        <h2 className="text-2xl font-bold text-center text-pink-600 mb-4">
          Signup / Login 🧸
        </h2>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="Name"
            onFocus={() => setFocus("name")}
            onBlur={() => setFocus("")}
            className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-pink-300 outline-none"
          />
          <input
            type="email"
            placeholder="Email"
            onFocus={() => setFocus("email")}
            onBlur={() => setFocus("")}
            className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-pink-300 outline-none"
          />
          <input
            type="password"
            placeholder="Password"
            onFocus={() => setFocus("password")}
            onBlur={() => setFocus("")}
            className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-pink-300 outline-none"
          />

          <button
            type="submit"
            className="w-full bg-pink-500 hover:bg-pink-600 text-white py-2 rounded-xl transition-all"
          >
            Submit 💖
          </button>
        </form>
      </div>
    </div>
  );
};

export default AuthForm;
