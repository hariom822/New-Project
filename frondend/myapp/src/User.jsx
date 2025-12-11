import React, { useEffect, useState } from "react";
import axios from "axios";

const User = ({ username }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        setUser(user);
      } catch (err) {
        console.error("Error fetching user:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [username]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-gray-600 text-lg">Loading...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-red-600 text-lg">User not found</p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-500 to-purple-600">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">
          User Profile
        </h2>
        <div className="space-y-4">
          <p className="text-gray-800">
            <span className="font-semibold">Name:</span> {user.name} {user.lastname}
          </p>
          <p className="text-gray-800">
            <span className="font-semibold">Email:</span> {user.email}
          </p>
          <p className="text-gray-800">
            <span className="font-semibold">Phone:</span> {user.phone}
          </p>
          <p className="text-gray-800">
            <span className="font-semibold">DOB:</span> {user.dob}
          </p>
          <p className="text-gray-800">
            <span className="font-semibold">Password:</span> {user.password}
          </p>
        </div>
      </div>
    </div>
  );
};

export default User;