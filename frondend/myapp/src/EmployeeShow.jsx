import React,{useState,useEffect} from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
  const EmployeeShow=()=>{
  const [upp, setUpp] = useState(null);
  const [show, setShow] = useState([]);
  const [tr, setTr] = useState(false);
  const [one, setOne] = useState(false);
  const [moreDetailId, setMoreDetailId] = useState(null);
  const navigate=useNavigate()
  useEffect(() => {
     const token=JSON.parse(localStorage.getItem("token"))
        console.log(token)
        if(!token){
            alert("token expire")
            navigate("/login")
        }
    showdata();
  }, []); 
  const showdata = async () => {
     const token=JSON.parse(localStorage.getItem("token"))
     try{
    const res = await axios.get(`http://localhost:8080/employees/allemployee`,{
        headers:{
            Authorization:`Bearer ${token}`
        }
    })
       setShow(res.data);
    console.log(">>>>data",res.data)
    setTr(true);
    setOne(false);
    setMoreDetailId(null);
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
    // const res = await axios.get("http://localhost:8080/employees/allemployee");
    // setShow(res.data);
    // console.log(">>>>data",res.data)
    // setTr(true);
    // setOne(false);
    // setMoreDetailId(null);
  };
  const deletedata = async (id) => {
         const token=JSON.parse(localStorage.getItem("token"))
     try{
    const res = await axios.delete(`http://localhost:8080/employees/deleteemployee/${id}`,{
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
         try{
    const res = await axios.get(`http://localhost:8080/employees/allemployee`,{
        headers:{
            Authorization:`Bearer ${token}`
        }
    })
       setShow(res.data);
    setTr(true);
    setOne(false);
    setMoreDetailId(null);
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
    // await axios.delete(`http://localhost:8080/employees/deleteemployee/${id}`);
    // const res = await axios.get(`http://localhost:8080/employees/allemployee`);
    // setShow(res.data);
    // setTr(true);
    // setOne(false);
    // setMoreDetailId(null);
  };
  const goToFindone = (id) => {
    navigate(`/employeeone/${id}`);
  };

    return(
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
                  <p>employeename: {x.employeename}</p>
                  <p>employeemail: {x.employeemail}</p>
                  <p>employephone: {x.employephone}</p>
                  <p>employeaddress: {x.employeaddress}</p>
                  <button
                    onClick={() => setMoreDetailId(null)}
                    className="mt-3 w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg transition">
                    Less Detail
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                 <p>employeename: {x.employeename}</p>
                  <p>employeemail: {x.employeemail}</p>
                  <p>employephone: {x.employephone}</p>
                  <p>employeaddress: {x.employeaddress}</p>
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
          <p>employeename: {x.employeename}</p>
                  <p>employeemail: {x.employeemail}</p>
                  <p>employephone: {x.employephone}</p>
                  <p>employeaddress: {x.employeaddress}</p>
          <button
            onClick={showdata}
            className="mt-3 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition"
          >
            Back to All
          </button>
        </div>
      ) : null}
    </div>
    )
}
export default EmployeeShow;