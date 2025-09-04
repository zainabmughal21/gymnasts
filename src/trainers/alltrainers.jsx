import React, { useState, useEffect } from "react";
import { Pencil, Trash2, X, User, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import axios from "axios";

const Alltrainers = () => {
  const [trainers, setTrainers] = useState([]);
  const [selectedTrainer, setSelectedTrainer] = useState(null);

  // Fetch trainers from backend
  useEffect(() => {
    axios
      .get("http://localhost:5000/signup/trainers")
      .then((res) => {
        setTrainers(res.data);
      })
      .catch((err) => {
        console.error("Error fetching trainers:", err);
      });
  }, []);

  // Handle edit (navigate to edit page or modal)
  const handleEdit = (id) => {
    console.log("Edit trainer with ID:", id);
    // Example: navigate(`/edittrainer/${id}`);
  };

  // Handle remove (delete trainer from backend)
  const handleRemove = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/signup/user/${id}`);
      setTrainers(trainers.filter((trainer) => trainer.id !== id));
    } catch (error) {
      console.error("Error deleting trainer:", error);
    }
  };

  return (
    <div className="p-4">
      {/* Page header with Add Trainer button */}
      <div className="flex justify-between items-center mb-3">
        <h1 className="text-xl font-bold">Our Trainers</h1>
        <Link to="/addtrainer">
          <button className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg shadow hover:bg-indigo-700 transition">
            <Plus size={18} /> Add Trainer
          </button>
        </Link>
      </div>

      {/* Trainers grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {trainers.map((trainer) => (
          <div
            key={trainer.id}
            onClick={() => setSelectedTrainer(trainer)}
            className="bg-white rounded-lg shadow p-4 cursor-pointer hover:shadow-md hover:scale-[1.02] transition flex flex-col items-center text-center"
          >
            {/* User icon with status dot */}
            <div className="relative w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center mb-2">
              <User size={30} className="text-indigo-600" />
              <span
                className={`absolute bottom-1 right-1 w-4 h-4 rounded-full border-2 border-white ${
                  trainer.status === "active" ? "bg-green-500" : "bg-gray-400"
                }`}
              ></span>
            </div>
            <h2 className="text-sm font-semibold">{trainer.firstname}</h2>
            <p className="text-xs text-gray-500">{trainer.trainerType}</p>
          </div>
        ))}
      </div>

      {/* Trainer detail modal */}
      {selectedTrainer && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center backdrop-blur-sm z-50">
          <div className="bg-white rounded-2xl shadow-xl w-80 p-6 relative">
            {/* Close button */}
            <button
              onClick={() => setSelectedTrainer(null)}
              className="absolute top-3 right-3 text-gray-600 hover:text-black"
            >
              <X size={20} />
            </button>

            {/* Trainer details */}
            <div className="flex flex-col items-center text-center">
              <div className="relative w-24 h-24 rounded-full bg-indigo-100 flex items-center justify-center mb-4">
                <User size={50} className="text-indigo-600" />
                <span
                  className={`absolute bottom-2 right-2 w-5 h-5 rounded-full border-2 border-white ${
                    selectedTrainer.status === "active"
                      ? "bg-gray-500"
                      : "bg-green-400"
                  }`}
                ></span>
              </div>

              <h2 className="text-lg font-bold">{selectedTrainer.name}</h2>
              <p className="text-gray-600">{selectedTrainer.specialty}</p>

              {/* Example extra info */}
              <div className="mt-4 text-sm text-gray-700 space-y-1">
                <p>📞 Contact: {selectedTrainer.contactNo || "N/A"}</p>
                <p>📧 Email: {selectedTrainer.email || "N/A"}</p>
                <p>🏋️ Experience: {selectedTrainer.workExperience || "N/A"}</p>
              </div>

              {/* Action buttons */}
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => handleEdit(selectedTrainer.id)}
                  className="flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 text-sm"
                >
                  <Pencil size={14} /> Edit
                </button>
                <button
                  onClick={() => handleRemove(selectedTrainer.id)}
                  className="flex items-center gap-1 px-3 py-1 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 text-sm"
                >
                  <Trash2 size={14} /> Remove
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Alltrainers;
