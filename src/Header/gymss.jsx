import { Link, useParams } from "react-router-dom";
import React, { useEffect, useState, useContext } from "react";
import { FaStar } from "react-icons/fa";
import { motion } from "framer-motion";
import { AuthContext } from "../components/authcontext";
import axios from "axios";

const AllGyms = () => {
  const [gyms, setGyms] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user_id } = useParams();
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchGyms = () => {
      const token = localStorage.getItem("token");

      if (!user_id) {
        console.error("No userId found in params");
        setLoading(false);
        return;
      }

      axios
        .get(`http://localhost:5000/store/user/${user_id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        })
        .then((res) => {
          console.log("Fetched gyms:", res.data);

          if (Array.isArray(res.data)) {
            setGyms(res.data);
          } else if (Array.isArray(res.data.gyms)) {
            setGyms(res.data.gyms);
          } else {
            setGyms([]);
          }
        })
        .catch((err) => {
          console.error("Error fetching gyms:", err);
          setGyms([]);
        })
        .finally(() => {
          setLoading(false);
        });
    };

    fetchGyms();
  }, [user_id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-white">
        <p>Loading gyms...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-white p-8 bg-gradient-to-b from-black via-black/90 to-black">
      <h1 className="text-4xl font-bold mb-4 mt-10 text-center tracking-wide">
        Your Registered Gyms
      </h1>
      <p className="text-center text-gray-400 mb-20 max-w-xl mx-auto">
        Here you can view and manage all the gyms you’ve registered.
      </p>

      {Array.isArray(gyms) && gyms.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {gyms.map((gym, index) => (
            <motion.div
              key={gym.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 1,
                delay: index * 0.1,
                ease: "easeInOut",
              }}
              className="relative group rounded-2xl overflow-hidden shadow-lg hover:scale-105 transform transition duration-300"
            >
              <img
                src={gym.imgLink}
                alt={gym.store_name}
                className="h-56 w-full object-cover group-hover:opacity-80 transition"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent"></div>

              {/* ⭐ Rating */}
              <div className="absolute top-3 left-3 flex items-center bg-black/70 px-2 py-1 rounded-full">
                <FaStar className="text-yellow-400 text-sm" />
                <span className="ml-1 text-sm font-medium text-gray-200">
                  4.9
                </span>
              </div>

              {/* Gym Details */}
              <div className="absolute bottom-4 left-4 right-4">
                <h2 className="text-2xl font-bold">{gym.store_name}</h2>
                <p className="text-gray-400">{gym.location}</p>
                <p className="text-sm text-gray-500">Owner: {gym.owner}</p>
                <Link to={`/dashboard/:id`}>
                  <button className="mt-3 w-full bg-gradient-to-r from-gray-800 to-gray-600 text-white px-4 py-2 rounded-lg font-medium hover:from-gray-700 hover:to-gray-500 transition">
                    View Details
                  </button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-400">No gyms registered yet.</p>
      )}

      {/* Add Gym Button */}
      <Link to={`/addGymform/:id`}>
        <button className="items-center w-64 h-16 p-2 m-1 rounded-xl text-xl font-bold font-oswald text-white bg-[#2a2929] hover:rounded-full mt-40 animate-updown">
          + Add More
        </button>
      </Link>
    </div>
  );
};

export default AllGyms;
