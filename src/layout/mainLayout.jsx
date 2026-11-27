import React from 'react'
import Sidebar from "../components/Sidebar/sideBar"; //import the component as it appears o your file structure

const MainLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-[#F9FAFB]">
      {/* Sidebar */}
      <Sidebar />

      {/* Page content */}
      <main className="flex-1 overflow-y-auto p-[16px]">
        {children}
      </main>
    </div>
  );
};

export default MainLayout;
