import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const Findone = () => {
  const [data, setData] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get(`http://localhost:8080/users/oneuser?id=${id}`);
      setData(res.data);
    }
    fetchData();
  }, [id]);

  if (!data) return <p className="text-white text-center mt-10">Loading...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-900 to-black text-white p-6 flex justify-center items-start">
      <div className="bg-gray-800 rounded-lg shadow-lg p-6 w-full max-w-lg space-y-3">
        <h2 className="text-2xl font-bold text-center mb-4">User Details</h2>
        <p><span className="font-semibold">Firstname:</span> {data.firstname}</p>
        <p><span className="font-semibold">Lastname:</span> {data.lastname}</p>
        <p><span className="font-semibold">Fathername:</span> {data.fathername}</p>
        <p><span className="font-semibold">Mothername:</span> {data.mathername}</p>
        <p><span className="font-semibold">Village:</span> {data.vilage}</p>
        <p><span className="font-semibold">City:</span> {data.city}</p>
        <p><span className="font-semibold">Pincode:</span> {data.pincode}</p>
        <p><span className="font-semibold">State:</span> {data.state}</p>
        <p><span className="font-semibold">Country:</span> {data.country}</p>
        <p><span className="font-semibold">Age:</span> {data.age}</p>
        <p><span className="font-semibold">DOB:</span> {data.dob}</p>
        <p><span className="font-semibold">Email:</span> {data.email}</p>
        <p><span className="font-semibold">Phone:</span> {data.phone}</p>
        <p><span className="font-semibold">Aadhaar No:</span> {data.aadhaarno}</p>
        <p><span className="font-semibold">PAN No:</span> {data.PANno}</p>
        <p><span className="font-semibold">Gender:</span> {data.gender}</p>
        <p><span className="font-semibold">Password:</span> {data.password}</p>
        <hr className="border-gray-700" />
      </div>
    </div>
  );
}

export default Findone;
