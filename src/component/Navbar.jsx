import React from "react";
import { assets } from "../assets/asset";
import { NavLink } from "react-router-dom";
import { ChevronDown, Filter, Search } from "lucide-react";

const Navbar = () => {
  return (
    <div className="bg-white flex items-center justify-between text-sm py-1 mb-5 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] px-8">
      <img className="w-28 cursor-pointer" src={assets.logo} alt="" />
      <ul className="hidden md:flex items-start gap-5 font-medium">
        <NavLink to="/">
          <li className="py-1">Home</li>
          <hr className="border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden" />
        </NavLink>
        <li className="group relative py-1 cursor-pointer">
          <NavLink to="/about" className="">
            About
          </NavLink>
          {/* <ChevronDown className="w-5 h-5" /> */}
          {/* Submenu */}
          <ul className="absolute left-0 top-full mt-12 w-70 bg-white shadow-md rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
            <li className="px-4 py-3 text-gray-500 hover:bg-[#008dd0] hover:text-white hover:px-8 transition-all duration-200">
              <NavLink to="/about/company">About Us</NavLink>
            </li>
            <li className="px-4 py-3 text-gray-500 hover:bg-[#008dd0] hover:text-white hover:px-8 transition-all duration-200">
              <NavLink to="/about/team">Board of Directors</NavLink>
            </li>
            <li className="px-4 py-3 text-gray-500 hover:bg-[#008dd0] hover:text-white hover:px-8 transition-all duration-200">
              <NavLink to="/about/history">Executive Managment</NavLink>
            </li>
            <li className="px-4 py-3 text-gray-500 hover:bg-[#008dd0] hover:text-white hover:px-8 transition-all duration-200">
              <NavLink to="/about/history">Organizational Structure</NavLink>
            </li>
          </ul>
        </li>
        <li className="group relative py-1 cursor-pointer">
          <NavLink to="/about">Services</NavLink>
          {/* Submenu */}
          <ul className="absolute left-0 top-full mt-12 w-70 bg-white shadow-md rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
            <li className="px-4 py-3 text-gray-500 hover:bg-[#008dd0] hover:text-white hover:px-8 transition-all duration-200">
              <NavLink to="/about/company">Credit Service</NavLink>
            </li>
            <li className="px-4 py-3 text-gray-500 hover:bg-[#008dd0] hover:text-white hover:px-8 transition-all duration-200">
              <NavLink to="/about/team">Saving And Deposit</NavLink>
            </li>
            <li className="px-4 py-3 text-gray-500 hover:bg-[#008dd0] hover:text-white hover:px-8 transition-all duration-200">
              <NavLink to="/about/history">Digital Technologies</NavLink>
            </li>
            <li className="px-4 py-3 text-gray-500 hover:bg-[#008dd0] hover:text-white hover:px-8 transition-all duration-200">
              <NavLink to="/about/history">Agent SServices</NavLink>
            </li>
          </ul>
        </li>
        <li className="group relative py-1 cursor-pointer">
          <NavLink to="/about">Media</NavLink>
          {/* Submenu */}
          <ul className="absolute left-0 top-full mt-12 w-70 bg-white shadow-md rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
            <li className="px-4 py-3 text-gray-500 hover:bg-[#008dd0] hover:text-white hover:px-8 transition-all duration-200">
              <NavLink to="/about/company">News</NavLink>
            </li>
            <li className="px-4 py-3 text-gray-500 hover:bg-[#008dd0] hover:text-white hover:px-8 transition-all duration-200">
              <NavLink to="/about/team">Bid</NavLink>
            </li>
            <li className="px-4 py-3 text-gray-500 hover:bg-[#008dd0] hover:text-white hover:px-8 transition-all duration-200">
              <NavLink to="/about/history">Anouncement</NavLink>
            </li>
            <li className="px-4 py-3 text-gray-500 hover:bg-[#008dd0] hover:text-white hover:px-8 transition-all duration-200">
              <NavLink to="/about/history">Anual Report</NavLink>
            </li>
            <li className="px-4 py-3 text-gray-500 hover:bg-[#008dd0] hover:text-white hover:px-8 transition-all duration-200">
              <NavLink to="/about/history">Press Release</NavLink>
            </li>
          </ul>
        </li>
        <NavLink to="/about">
          <li className="py-1">Vacancy</li>
          <hr className="border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden" />
        </NavLink>
        <NavLink to="/about">
          <li className="py-1">ABOUT</li>
          <hr className="border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden" />
        </NavLink>
      </ul>
      <div className="flex items-center px-4">
        <div className="flex-1 max-w-md mx-8">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search Anything"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all "
            />
            <button className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-600">
              <Filter className="w-5 h-5" />
            </button>
          </div>
        </div>
        <button className="bg-blue-500 px-8 py-2.5 text-white rounded-xl cursor-pointer hover:bg-blue-600">
          Contact Us
        </button>
      </div>
    </div>
  );
};

export default Navbar;
