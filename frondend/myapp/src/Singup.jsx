import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate,Link } from 'react-router-dom'

const Singup = () => {
  const [data, setData] = useState({
    firstname: "",
    lastname: "",
    age: "",
    fathername: "",
    mathername: "",
    vilage: "",
    city: "",
    pincode: "",
    state: "",
    country: "",
    dob: "",
    email: "",
    phone: "",
    aadhaarno: "",
    PANno: "",
    gender: "",
    password: "",
  })
const navigate=useNavigate()
  const formdata = async (e) => {
    e.preventDefault()
    await axios.post("http://localhost:8080/users/", data)
    console.log(data)
    const token=JSON.parse(localStorage.getItem("token"))
        console.log(token)
    alert("Data Submitted Successfully")
     const result=axios.post("http://localhost:8080/users/",data,{
        headers:{
            'Authorization':`Bearer ${token}`
        }
     })
     console.log(result)
     navigate('/login')
    setData({
      firstname: "",
      lastname: "",
        age: "",
        fathername: "",
        mathername: "",
        vilage: "",
        city: "",
        pincode: "",
        state: "",
        country: "",
        dob: "",
        email: "",
        phone: "",
        aadhaarno: "",
        PANno: "",
        gender: "",
        password: "",
    })
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-500 to-purple-600">
      <form
        onSubmit={formdata}
        className="bg-white shadow-lg rounded-lg p-8 w-full max-w-lg space-y-4"
      >
        <h2 className="text-2xl font-bold text-center text-gray-700">Signup Form</h2>

        <input type="text" placeholder="First Name" value={data.firstname}
          onChange={(e) => setData({ ...data, firstname: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none" />

        <input type="text" placeholder="Last Name" value={data.lastname}
          onChange={(e) => setData({ ...data, lastname: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none" />

        <input type="number" placeholder="Age" value={data.age}
          onChange={(e) => setData({ ...data, age: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none" />

        <input type="text" placeholder="Father Name" value={data.fathername}
          onChange={(e) => setData({ ...data, fathername: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none" />

        <input type="text" placeholder="Mother Name" value={data.mathername}
          onChange={(e) => setData({ ...data, mathername: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none" />

        <input type="text" placeholder="Village" value={data.vilage}
          onChange={(e) => setData({ ...data, vilage: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none" />

        <input type="text" placeholder="City" value={data.city}
          onChange={(e) => setData({ ...data, city: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none" />

        <input type="text" placeholder="Pincode" value={data.pincode}
          onChange={(e) => setData({ ...data, pincode: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none" />

        <input type="text" placeholder="State" value={data.state}
          onChange={(e) => setData({ ...data, state: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none" />

        <input type="text" placeholder="Country" value={data.country}
          onChange={(e) => setData({ ...data, country: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none" />

        <input type="date" value={data.dob}
          onChange={(e) => setData({ ...data, dob: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none" />

        <input type="email" placeholder="Email" value={data.email}
          onChange={(e) => setData({ ...data, email: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none" />

        <input type="number" placeholder="Phone" value={data.phone}
          onChange={(e) => setData({ ...data, phone: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none" />

        <input type="number" placeholder="Aadhaar No" value={data.aadhaarno}
          onChange={(e) => setData({ ...data, aadhaarno: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none" />

        <input type="text" placeholder="PAN No" value={data.PANno}
          onChange={(e) => setData({ ...data, PANno: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none" />

        <input type="text" placeholder="Gender" value={data.gender}
          onChange={(e) => setData({ ...data, gender: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none" />

        <input type="password" placeholder="Password" value={data.password}
          onChange={(e) => setData({ ...data, password: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none" />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-300"
        >
          Submit
        </button>
        <Link to="/login" className="text-blue-600 hover:underline block font-bold text-center">
          Already have an account? Login
        </Link>

      </form>
    </div>
  )
}

export default Singup