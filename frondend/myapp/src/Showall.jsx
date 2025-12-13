import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Showall = () => {
  const [upp, setUpp] = useState(null);
  const [show, setShow] = useState([]);
  const [tr, setTr] = useState(false);
  const [one, setOne] = useState(false);
  const [moreDetailId, setMoreDetailId] = useState(null);
  const navigate=useNavigate()
  useEffect(() => {
    showdata();
  }, []); 
  const showdata = async () => {
       const token=JSON.parse(localStorage.getItem("token"))
        console.log(token)
        try{
    const res = await axios.get("http://localhost:8080/users/alluser",{
        headers:{
            Authorization:`Bearer ${token}`
        }
    })
    setShow(res.data);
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
    // const res = await axios.get("http://localhost:8080/users/alluser");
   
    setTr(true);
    setOne(false);
    setMoreDetailId(null);
   
  };

  const deletedata = async (id) => {
    await axios.delete(`http://localhost:8080/users/delete/${id}`);
    const res = await axios.get(`http://localhost:8080/users/alluser`);
    setShow(res.data);
    setTr(true);
    setOne(false);
    setMoreDetailId(null);
  };
  const goToFindone = (id) => {
    navigate(`/findone/${id}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-900 to-black text-white p-6 ml-64">
      {tr ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {show.map((x) => (
            <div
              key={x._id}
              className="bg-gray-800 rounded-lg shadow-lg p-4 hover:scale-105 transform transition"
            >
              {moreDetailId === x._id ? (
                <div className="space-y-2">
                  <p>Firstname: {x.firstname}</p>
                  <p>Lastname: {x.lastname}</p>
                  <p>Age: {x.age}</p>
                  <p>Fathername: {x.fathername}</p>
                  <p>Mothername: {x.mathername}</p>
                  <p>Village: {x.vilage}</p>
                  <p>City: {x.city}</p>
                  <p>Pincode: {x.pincode}</p>
                  <p>State: {x.state}</p>
                  <p>Country: {x.country}</p>
                  <p>DOB: {x.dob}</p>
                  <p>Email: {x.email}</p>
                  <p>Phone: {x.phone}</p>
                  <p>Aadhaar No: {x.aadhaarno}</p>
                  <p>PAN No: {x.PANno}</p>
                  <p>Gender: {x.gender}</p>
                  <p>Password: {x.password}</p>
                  <button
                    onClick={() => setMoreDetailId(null)}
                    className="mt-3 w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg transition"
                  >
                    Less Detail
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <p>Firstname: {x.firstname}</p>
                  <p>Age: {x.age}</p>
                  <p>Email: {x.email}</p>
                  <p>Phone: {x.phone}</p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <button
                      onClick={() => deletedata(x._id)}
                      className="bg-red-600 hover:bg-red-700 px-3 py-2 rounded-lg transition"
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => goToFindone(x._id)}
                      className="bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded-lg transition"
                    >
                      Find One
                    </button>
                    <button
                      onClick={() => setMoreDetailId(x._id)}
                      className="bg-green-600 hover:bg-green-700 px-3 py-2 rounded-lg transition"
                    >
                      More Detail
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : one && upp ? (
        <div className="bg-gray-800 rounded-lg shadow-lg p-6 space-y-2">
          <p>Firstname: {upp.firstname}</p>
          <p>Lastname: {upp.lastname}</p>
          <p>Age: {upp.age}</p>
          <p>Fathername: {upp.fathername}</p>
          <p>Mothername: {upp.mathername}</p>
          <p>Village: {upp.vilage}</p>
          <p>City: {upp.city}</p>
          <p>Pincode: {upp.pincode}</p>
          <p>State: {upp.state}</p>
          <p>Country: {upp.country}</p>
          <p>DOB: {upp.dob}</p>
          <p>Email: {upp.email}</p>
          <p>Phone: {upp.phone}</p>
          <p>Aadhaar No: {upp.aadhaarno}</p>
          <p>PAN No: {upp.PANno}</p>
          <p>Gender: {upp.gender}</p>
          <p>Password: {upp.password}</p>
          <button
            onClick={showdata}
            className="mt-3 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition"
          >
            Back to All
          </button>
        </div>
      ) : null}
    </div>
  );
};

export default Showall;