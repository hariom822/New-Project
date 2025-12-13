import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
   
  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <h1 className="text-xl font-bold">My App</h1>
          <div className="hidden md:flex space-x-4">
            <NavLink
              to="/singup"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg transition ${
                  isActive
                    ? "bg-white text-blue-600 font-semibold"
                    : "bg-blue-800 hover:bg-blue-700"
                }`
              }
            >
              Signup
            </NavLink>
            <NavLink
              to="/showall"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg transition ${
                  isActive
                    ? "bg-white text-blue-600 font-semibold"
                    : "bg-blue-800 hover:bg-blue-700"
                }`
              }
            >
              Showall
            </NavLink>
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg transition ${
                  isActive
                    ? "bg-white text-blue-600 font-semibold"
                    : "bg-blue-800 hover:bg-blue-700"
                }`
              }
            >
              Login
            </NavLink>
            <NavLink
              to="/user"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg transition ${
                  isActive
                    ? "bg-white text-blue-600 font-semibold"
                    : "bg-blue-800 hover:bg-blue-700"
                }`
              }
            >
              User
            </NavLink>
            <NavLink
              to="/reset"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg transition ${
                  isActive
                    ? "bg-white text-blue-600 font-semibold"
                    : "bg-blue-800 hover:bg-blue-700"
                }`
              }
            >
              Reset
            </NavLink>
          </div>
        </div>
      </div>

      <div className="md:hidden flex flex-col space-y-2 px-4 pb-4">
        <NavLink
          to="/singup"
          className={({ isActive }) =>
            `block px-4 py-2 rounded-lg ${
              isActive
                ? "bg-white text-blue-600 font-semibold"
                : "bg-blue-800 hover:bg-blue-700"
            }`
          }
        >
          Signup
        </NavLink>
        <NavLink
          to="/showall"
          className={({ isActive }) =>
            `block px-4 py-2 rounded-lg ${
              isActive
                ? "bg-white text-blue-600 font-semibold"
                : "bg-blue-800 hover:bg-blue-700"
            }`
          }
        >
          Showall
        </NavLink>
        <NavLink
          to="/forget"
          className={({ isActive }) =>
            `block px-4 py-2 rounded-lg ${
              isActive
                ? "bg-white text-blue-600 font-semibold"
                : "bg-blue-800 hover:bg-blue-700"
            }`
          }
        >
          Forget
        </NavLink>
        <NavLink
          to="/user"
          className={({ isActive }) =>
            `block px-4 py-2 rounded-lg ${
              isActive
                ? "bg-white text-blue-600 font-semibold"
                : "bg-blue-800 hover:bg-blue-700"
            }`
          }
        >
          User
        </NavLink>
        <NavLink
          to="/reset"
          className={({ isActive }) =>
            `block px-4 py-2 rounded-lg ${
              isActive
                ? "bg-white text-blue-600 font-semibold"
                : "bg-blue-800 hover:bg-blue-700"
            }`
          }
        >
          Reset
        </NavLink>
      </div>
    </nav>
  );
};

export default Header;