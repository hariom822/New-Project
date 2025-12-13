import React,{useState,useEffect} from "react";
import axios from "axios";
import { Link,useNavigate } from "react-router-dom";

const EmployeeAdd=()=>{
    const [data, setData] = useState({
       employeename: "",
       employeemail: "",
       employephone: "",
       employeaddress: ""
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
    const res = await axios.post("http://localhost:8080/employees/", data,{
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
    // await axios.post("http://localhost:8080/employees/", data)
    // console.log(data)
    
    alert("Data Submitted Successfully")
   
    setData({
       employeename: "",
       employeemail: "",
       employephone: "",
       employeaddress: ""
    })
  }
    return(
         <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-500 to-purple-600">
      <form
        onSubmit={formdata}
        className="bg-white shadow-lg rounded-lg p-8 w-full max-w-lg space-y-4"
      >
        <h2 className="text-2xl font-bold text-center text-gray-700">Employee Form</h2>
         <h6>Employee Name</h6>
        <input type="text" placeholder="Employee Name" value={data.employeename}
          onChange={(e) => setData({ ...data, employeename: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none" />

       <h6>Employee Email</h6>
        <input type="email" placeholder="Employee Email" value={data.employeemail}
          onChange={(e) => setData({ ...data, employeemail: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none" />

        <h6>Employee Phone</h6>
        <input type="number" placeholder="Employe Phone" value={data.employephone}
          onChange={(e) => setData({ ...data, employephone: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none" />
         
         <h6>Employee Address</h6>
         <input type="text" placeholder="Employe Address" value={data.employeaddress}
          onChange={(e) => setData({ ...data, employeaddress: e.target.value })}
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
export default EmployeeAdd