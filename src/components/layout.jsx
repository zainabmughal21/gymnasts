import Header from "./header";
import Sidebar from "./sidebarr";
import { Outlet } from "react-router-dom";
import Topbar from "./topbar";

const Layout = () => {
  return (
    <div className="flex h-screen bg-gray-100 pl-1.5">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex flex-col flex-1">
        {/* Topbar spans full width next to sidebar */}
        <div className="w-full">
          <Topbar />
        </div>

        {/* Page content */}
        <main className="flex-1 p-4 bg-gray-100 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
