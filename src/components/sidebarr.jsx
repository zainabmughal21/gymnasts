import React, { useState, useEffect , useContext } from "react";
import { X, ChevronRight, Plus } from "lucide-react";
import AddStoreForm from "../Forms/addGymform";
import { FolderOpen } from "lucide-react";
import { TbLayoutGridAdd } from "react-icons/tb";
import axios from "axios";
import { Link , useParams} from "react-router-dom";
import { AuthContext } from "./authcontext"; 

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(true);
  const [activeItem, setActiveItem] = useState("Dashboard");
  const [showForm, setShowForm] = useState(false);
   const { user_id } = useParams();
  
 

  const [stores, setStores] = useState([]);
  const { user } = useContext(AuthContext);
 
      
  // ✅ fetch stores from backend on mount
  // useEffect(() => {
  //   const fetchStores = async () => {
  //     try {
  //       const res = await axios.get("http://localhost:5000/store/add");
  //       setStores(res.data); // assuming res.data is array of stores
  //     } catch (err) {
  //       console.error("Error fetching stores:", err);
  //     }
  //   };
  //   fetchStores();
  // }, []);

  // ✅ add new store into state (after saving in backend)
  const handleAddStore = (newStore) => {
    setStores((prev) => [...prev, newStore]);
    setShowForm(false);
  };

  return (
    <>
      <div className="flex h-[714px] bg-gray-100 mt-1">
        <div className="flex rounded-2xl overflow-hidden relative">

          <div
            className={`${collapsed ? "w-0 overflow-hidden" : "w-16"
              } bg-[#524f4b] text-white flex flex-col items-center py-6 transition-all duration-500`}
          >
            <button
              onClick={() => setCollapsed(true)}
              className="p-2 rounded-full hover:bg-gray-700 transition"
            >
              <X size={20} />
            </button>

            {/* Plus Button */}
            <div className="rounded-full bg-transparent border border-gray-50 hover:bg-[#0a0a0a] p-4 w-6 h-6 mt-4 flex items-center justify-center">
              <button onClick={() => setShowForm(true)} className="transition">
                <Plus size={20} />
              </button>
            </div>
            <Link
            to={`/gymss/${user.id}`}>
              <div className="rounded-full bg-transparent border border-transparent hover:bg-[#0a0a0a] p-4 w-6 h-6 mt-4 flex items-center justify-center">
                <button onClick={() => setShowForm(true)} className="transition">
                  <TbLayoutGridAdd size={20} />
                </button>
              </div>
            </Link>


            {/* ✅ stores from backend */}
            {/* <div className="mt-6 flex flex-col gap-2 text-xs text-center">
              {stores.map((store, idx) => (
                <div
                  key={store._id || idx}
                  className="bg-[#322d2a] border-2 border-[#b2afaf] -px-1  py-1 rounded-lg w-12 h-10 flex items-center justify-center"
                  title={`${store.store_name} - ${store.location}`}
                >
                  {store.store_name.slice(0, 3)}
                </div>
              ))}
            </div> */}
          </div>

          <div
            className={`${collapsed ? "w-72" : "w-[226px]"
              } bg-black/85 text-white flex flex-col justify-between p-6 transition-all duration-500 relative`}
          >
            <div>
              <h1 className="text-xl font-bold mb-4">Control panel</h1>
              <ul className="space-y-2">
                {["Back to Dashboard", "logout", "Settings"].map((item) => (
                  <li
                    key={item}
                    onClick={() => setActiveItem(item)}
                    className={`rounded-lg p-2 cursor-pointer transition ${activeItem === item
                      ? "bg-[#504f4f]"
                      : "hover:bg-[#656464]"
                      }`}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            {collapsed && (
              <button
                onClick={() => setCollapsed(false)}
                className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white text-black p-0.5 rounded-full shadow hover:bg-gray-200 transition animate-wiggleX"
              >
                <ChevronRight size={28} />
              </button>
            )}
          </div>
        </div>
      </div>
      {showForm && (
        <AddStoreForm
          onClose={() => setShowForm(false)}
          onAddStore={handleAddStore}
        />
      )}
    </>
  );
};

export default Sidebar;   
