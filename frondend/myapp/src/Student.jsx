import React, { useEffect, useState } from "react";
import { Link,useNavigate } from "react-router-dom";
import axios from "axios";
const Student=()=>{
    const [data, setData] = useState({
       studentname: "",
       studentaddress: "",
       studentemail: "",
       studentphone: ""
     })
     const navigate=useNavigate()
     useEffect(()=>{
  const token=JSON.parse(localStorage.getItem("token"))
  if(!token){
    alert("token expire")
    navigate("/login")
  }
     },[])
    
     const formdata = async (e) => {
    e.preventDefault()
     const token=JSON.parse(localStorage.getItem("token"))
        console.log(token)
        try{
    const res = await axios.post("http://localhost:8080/students/", data,{
        headers:{
            Authorization:`Bearer ${token}`
        }
    })
  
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
     console.log(token)
    alert("Data Submitted Successfully")
    navigate("/studentshow")
    setData({
       studentname: "",
       studentaddress: "",
       studentemail: "",
       studentphone: ""
    })
    // await axios.post("http://localhost:8080/students/", data)
    // console.log(data)
    // const token=JSON.parse(localStorage.getItem("token"))
    //     console.log(token)
    // alert("Data Submitted Successfully")
    // setData({
    //    studentname: "",
    //    studentaddress: "",
    //    studentemail: "",
    //    studentphone: ""
    // })
  }
    return(
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-500 to-purple-600">
      <form
        onSubmit={formdata}
        className="bg-white shadow-lg rounded-lg p-8 w-full max-w-lg space-y-4"
      >
        <h2 className="text-2xl font-bold text-center text-gray-700">Student Form</h2>

        <input type="text" placeholder="First Name" value={data.studentname}
          onChange={(e) => setData({ ...data, studentname: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none" />

       
        <input type="text" placeholder="Village" value={data.studentaddress}
          onChange={(e) => setData({ ...data, studentaddress: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none" />

       
        <input type="email" placeholder="studentemail" value={data.studentemail}
          onChange={(e) => setData({ ...data, studentemail: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none" />

        <input type="number" placeholder="Phone" value={data.studentphone}
          onChange={(e) => setData({ ...data, studentphone: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none" />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-300"
        >
          Submit
        </button>
       

      </form>
    </div>
    )
}
export default Student