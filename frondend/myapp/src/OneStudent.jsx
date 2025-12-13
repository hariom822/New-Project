import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const OneStudent = () => {
  const [data, setData] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    const fetchData = async () => {
         const token=JSON.parse(localStorage.getItem("token"))
        console.log(token)
        try{
    const res = await axios.get(`http://localhost:8080/students/onestudent/${id}`,{
        headers:{
            Authorization:`Bearer ${token}`
        }
    })
   setData(res.data);
  }
    catch(error){
      if(error.response?.data.message==="Token expired"){
        alert("token expire ");
        localStorage.removeItem("token");
        navigate("/login")
        return;
      }
      console.error("error fetching data",error)
    }
    //   const res = await axios.get(`http://localhost:8080/students/onestudent/${id}`);
    //   setData(res.data);
    }
    fetchData();
  }, [id]);

  if (!data) return <p className="text-white text-center mt-10">Loading...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-900 to-black text-white p-6 flex justify-center items-start">
      <div className="bg-gray-800 rounded-lg shadow-lg p-6 w-full max-w-md space-y-3">
        <h2 className="text-2xl font-bold text-center mb-4">Student Details</h2>
        <p><span className="font-semibold">Student ID:</span> {data._id}</p>
        <p><span className="font-semibold">Name:</span> {data.studentname}</p>
        <p><span className="font-semibold">Address:</span> {data.studentaddress}</p>
        <p><span className="font-semibold">Email:</span> {data.studentemail}</p>
        <p><span className="font-semibold">Phone:</span> {data.studentphone}</p>
        <hr className="border-gray-700" />
      </div>
    </div>
  );
}

export default OneStudent;
