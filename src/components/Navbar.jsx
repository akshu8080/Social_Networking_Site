import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FaHouse, FaUser, FaUserGroup, FaEnvelope, FaBell, FaRightFromBracket } from 'react-icons/fa6';
 
import myLogo from '../assets/image.png';

const Navbar = () => {
  const activeLinkClass = "text-blue-600";
  const inactiveLinkClass = "text-gray-600 hover:text-blue-600";

  return (
    <nav className="bg-white shadow-md w-full px-4 py-2 flex justify-between items-center fixed top-0 z-50">
      
      <Link to="/" className="text-2xl font-bold text-blue-600">
        <img src={myLogo} alt="Site Logo" className="h-10 w-auto" />
      </Link>

      <div className="w-1/3">
        <input
          type="text"
          placeholder="Search for users, posts, or groups"
          className="bg-gray-100 w-full p-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex items-center space-x-6">
        <NavLink to="/" title="Home" className={({ isActive }) => isActive ? activeLinkClass : inactiveLinkClass}>
          <FaHouse size={24} />
        </NavLink>

        <NavLink to="/profile" title="Profile" className={({ isActive }) => isActive ? activeLinkClass : inactiveLinkClass}>
          <FaUser size={24} />
        </NavLink>

        <NavLink to="/friends" title="Friends" className={({ isActive }) => isActive ? activeLinkClass : inactiveLinkClass}>
          <FaUserGroup size={24} />
        </NavLink>

        <NavLink to="/messages" title="Messages" className={({ isActive }) => isActive ? activeLinkClass : inactiveLinkClass}>
          <FaEnvelope size={24} />
        </NavLink>

        <NavLink to="/notifications" title="Notifications" className={({ isActive }) => isActive ? activeLinkClass : inactiveLinkClass}>
          <FaBell size={24} />
        </NavLink>
        
        <button className="flex items-center bg-red-500 text-white px-3 py-2 rounded-md hover:bg-red-600">
          <FaRightFromBracket className="mr-2" /> Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;