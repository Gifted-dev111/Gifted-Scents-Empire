import React from 'react'
import { NavLink } from "react-router-dom";
import { FiHome, FiSettings, FiFileText, FiPlus, FiLogOut } from "react-icons/fi";

const linkClass = ({ isActive }) =>
  `flex items-center gap-[12px] rounded-[8px] p-[8px] transition hover:bg-[rgba(212,175,55,0.1)] ${
    isActive ? "bg-[rgba(212,175,55,0.16)] font-[700] text-[#D4AF37]" : ""
  }`;

const Sidebar = () => {
  const navItems = [
    { name: "Dashboard", icon: <FiHome />, path: "/" },
    { name: "Orders", icon: <FiSettings />, path: "/settings" },
    { name: "New Order", icon: <FiPlus />, path: "/order/new" },
    { name: "Wallet", icon: <FiFileText />, path: "/wallet" },
  ];

  return (
    <div className="flex min-h-screen w-[256px] flex-col bg-[#1A1F2C] p-[16px] text-[#FFFFFF]">
      <h2 className="text-[20px] font-[700] tracking-[0.3px]">Gifted Scents Empire</h2>
      <div className="mb-[24px] mt-[8px] h-[2px] w-[44px] rounded-full bg-[#D4AF37]"></div>
      <nav className="flex flex-col space-y-[16px]">
        {navItems.map((item) => (
          <NavLink key={item.name} to={item.path} className={linkClass}>
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto">
        <NavLink to="/logout" className={linkClass}>
          <FiLogOut />
          <span>Logout</span>
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
