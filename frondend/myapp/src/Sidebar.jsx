import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <nav className="bg-blue-600 text-white shadow-md h-screen w-64 fixed top-0 left-0 flex flex-col">
      <div className="px-4 py-4">
        <h1 className="text-xl font-bold">My App</h1>
      </div>

      <div className="flex flex-col space-y-2 px-4 mt-4">
        <NavLink
          to="/studentshow"
          className={({ isActive }) =>
            `px-4 py-2 rounded-lg transition ${
              isActive
                ? "bg-white text-blue-600 font-semibold"
                : "bg-blue-800 hover:bg-blue-700"
            }`
          }
        >
          studentshow
        </NavLink>

        <NavLink
          to="/student"
          className={({ isActive }) =>
            `px-4 py-2 rounded-lg transition ${
              isActive
                ? "bg-white text-blue-600 font-semibold"
                : "bg-blue-800 hover:bg-blue-700"
            }`
          }
        >
          Add Student
        </NavLink>

        <NavLink
          to="/employeeadd"
          className={({ isActive }) =>
            `px-4 py-2 rounded-lg transition ${
              isActive
                ? "bg-white text-blue-600 font-semibold"
                : "bg-blue-800 hover:bg-blue-700"
            }`
          }
        >
          Employee Add
        </NavLink>

        <NavLink
          to="/employeeshow"
          className={({ isActive }) =>
            `px-4 py-2 rounded-lg transition ${
              isActive
                ? "bg-white text-blue-600 font-semibold"
                : "bg-blue-800 hover:bg-blue-700"
            }`
          }
        >
          Employee Show
        </NavLink>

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
          to="/forget"
          className={({ isActive }) =>
            `px-4 py-2 rounded-lg transition ${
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
    </nav>
  );
};

export default Sidebar;
