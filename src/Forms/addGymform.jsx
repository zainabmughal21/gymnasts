import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import axios from "axios";

const AddStoreForm = ({ onClose, onAddStore }) => {
  const [userId, setUserId] = useState(null); // ✅ fixed initialization
  const [formData, setFormData] = useState({
    store_name: "",
    location: "",
    owner: "",
    imgLink: "",
  });

  // Get user_id from localStorage
  useEffect(() => {
    const id = localStorage.getItem("user_id");
    setUserId(id);
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // ✅ Send formData + user_id
      const res = await axios.post("http://localhost:5000/store/add", {
        ...formData,
        user_id: userId,
      });

      console.log("Submitted data:", { ...formData, user_id: userId });

      // ✅ Pass new store back to sidebar
      onAddStore(res.data.store || formData);

      alert(res.data.message || "Store added successfully");
      onClose();
    } catch (err) {
      console.error("Error adding store:", err);
      alert(err.response?.data?.message || "Failed to add store");
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50">
      <div className="bg-white w-[420px] h-80 p-6 rounded-xl shadow-lg relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black"
        >
          <X size={20} />
        </button>

        <h2 className="text-xl font-bold mb-4">Add New Gym</h2>
        <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
          <input
            type="text"
            name="store_name"
            placeholder="Gym Name"
            value={formData.store_name}
            onChange={handleChange}
            className="border p-2 rounded-lg"
            required
          />
          <input
            type="text"
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
            className="border p-2 rounded-lg"
            required
          />
          <input
            type="text"
            name="owner"
            placeholder="Owner"
            value={formData.owner}
            onChange={handleChange}
            className="border p-2 rounded-lg"
            required
          />
          <input
            type="text"
            name="imgLink"
            placeholder="Image Link"
            value={formData.imgLink}
            onChange={handleChange}
            className="border p-2 rounded-lg"
            required
          />
          <button
            type="submit"
            className="bg-black/85 text-white py-2 rounded-lg hover:bg-black/90 transition"
          >
            Save Store
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddStoreForm;
