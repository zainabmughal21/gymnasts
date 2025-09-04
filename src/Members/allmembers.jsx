import React, { useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { Link } from "react-router-dom";

const maleAvatar = "https://cdn-icons-png.flaticon.com/512/147/147144.png";
const femaleAvatar = "https://cdn-icons-png.flaticon.com/512/2922/2922561.png";

const Allmembers = () => {
    const [members, setMembers] = useState([
        {
            id: 1,
            name: "Ali Khan",
            gender: "male",
            status: "active",
            age: 25,
            phone: "0300-1234567",
            plan: "Gold Membership",
        },
        {
            id: 2,
            name: "Ayesha Malik",
            gender: "female",
            status: "inactive",
            age: 22,
            phone: "0311-7654321",
            plan: "Silver Membership",
        },
        {
            id: 3,
            name: "Ahmed Raza",
            gender: "male",
            status: "active",
            age: 28,
            phone: "0322-9876543",
            plan: "Platinum Membership",
        },
        {
            id: 4,
            name: "Sara Khan",
            gender: "female",
            status: "inactive",
            age: 26,
            phone: "0333-6549871",
            plan: "Basic Membership",
        },
    ]);

    const [selectedMember, setSelectedMember] = useState(null);

    const handleRemove = (id) => {
        setMembers((prev) => prev.filter((member) => member.id !== id));
    };

    const handleEdit = (id) => {
        setMembers((prev) =>
            prev.map((member) =>
                member.id === id
                    ? {
                        ...member,
                        status: member.status === "active" ? "inactive" : "active",
                    }
                    : member
            )
        );
    };

    return (
        <div className="p-4 relative">
            {/* Header with Add Button */}
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-xl font-bold">Gym Members</h1>
                <Link to="/memberregister/:id">
                    <button className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg shadow hover:bg-indigo-700 transition">
                        <Plus size={18} /> Add Member
                    </button>
                </Link>
            </div>

            {/* Members grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {members.map((member) => (
                    <div
                        key={member.id}
                        onClick={() => setSelectedMember(member)}
                        className="bg-white rounded-xl shadow p-4 flex flex-col items-center text-center hover:shadow-lg hover:scale-105 transition cursor-pointer relative"
                    >
                        {/* Avatar */}
                        <div className="relative">
                            <img
                                src={member.gender === "male" ? maleAvatar : femaleAvatar}
                                alt="avatar"
                                className="w-16 h-16 rounded-full mb-2"
                            />
                            {/* Online dot */}
                            {member.status === "active" && (
                                <span className="absolute bottom-3 right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
                            )}
                        </div>

                        {/* Name & Gender */}
                        <h2 className="font-semibold">{member.name}</h2>
                        <p className="text-sm text-gray-500 capitalize">{member.gender}</p>
                    </div>
                ))}
            </div>

            {/* Member Details Modal */}
            {selectedMember && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl shadow-xl p-6 w-[420px] h-[470px] relative animate-fadeIn">
                        {/* Close button */}
                        <button
                            onClick={() => setSelectedMember(null)}
                            className="absolute top-3 left-3 text-gray-600 hover:text-gray-800"
                        >
                            <X size={20} />
                        </button>

                        {/* Avatar */}
                        <div className="flex flex-col items-center mb-4">
                            <div className="border-1 border-teal-800 bg-teal-400 rounded-xl -mr-32 -mt-3 mb-3 text-sm h-[23px] w-40 px-1 text-white font-semibold justify-center pt-0.5 text-center">
                                ACTIVE MEMBERSHIP
                            </div>
                            <img
                                src={
                                    selectedMember.gender === "male" ? maleAvatar : femaleAvatar
                                }
                                alt="avatar"
                                className="w-28 h-28 rounded-full mt-8"
                            />
                            <h2 className="mt-2 text-lg font-bold">{selectedMember.name}</h2>
                            <p className="text-sm text-gray-500 capitalize">
                                {selectedMember.gender}
                            </p>
                        </div>

                        {/* Details */}
                        <div className="text-sm text-gray-700 space-y-2">
                            <p>
                                <strong>Status:</strong>{" "}
                                <span
                                    className={
                                        selectedMember.status === "active"
                                            ? "text-green-600"
                                            : "text-red-600"
                                    }
                                >
                                    {selectedMember.status}
                                </span>
                            </p>
                            <p>
                                <strong>Age:</strong> {selectedMember.age}
                            </p>
                            <p>
                                <strong>Phone:</strong> {selectedMember.phone}
                            </p>
                            <p>
                                <strong>Plan:</strong> {selectedMember.plan}
                            </p>
                        </div>

                        {/* Actions */}
                        <div className="flex justify-center gap-3 mt-4">
                            <button
                                onClick={() => handleEdit(selectedMember.id)}
                                className="flex items-center gap-1 bg-blue-100 text-blue-600 px-3 py-1 rounded-lg hover:bg-blue-200 transition"
                            >
                                <Pencil size={16} /> Edit
                            </button>
                            <button
                                onClick={() => {
                                    handleRemove(selectedMember.id);
                                    setSelectedMember(null);
                                }}
                                className="flex items-center gap-1 bg-red-100 text-red-600 px-3 py-1 rounded-lg hover:bg-red-200 transition"
                            >
                                <Trash2 size={16} /> Remove
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Allmembers;
