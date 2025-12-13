
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import { BrowserRouter,Routes,Route } from 'react-router-dom'
import User from './User'
import Findone from './Findone'
import Singup from './singup'
import Forget from './Forget'
import Reset from './Reset'
import Showall from './Showall'
import Header from './Header'
import Login from './Login'
import Student from './Student'
import OneStudent from './OneStudent'
import StudentShow from './StudentShow'
import EmployeeAdd from './EmployeeAdd'
import EmployeeShow from './EmployeeShow'
import EmpployeeOne from './EmployeeOne'
import Sidebar from './Sidebar'
function App() {
  const [count, setCount] = useState(0)
  return (
    <>
      <BrowserRouter>
      <Header/>
      <Sidebar/>
      <Routes>
        <Route path='/' element={<Singup/>}/>
        <Route path='/onestudent/:id' element={<OneStudent/>}/>
        <Route path='/studentshow' element={<StudentShow/>}/>
        <Route path='/employeeadd' element={<EmployeeAdd/>}/>
        <Route path='/employeeshow' element={<EmployeeShow/>}/>
        <Route path='/employeeone/:id' element={<EmpployeeOne/>}/>
        <Route path='/singup' element={<Singup/>}/>
        <Route path='/login' element={<Login/>}/>
       <Route path='/showall' element={<Showall/>}/>
       <Route path='/student' element={<Student/>}/>
        <Route path='/findone/:id' element={<Findone/>}/>
          <Route path='/reset' element={<Reset/>}/>
        <Route path='/forget' element={<Forget/>}/>
        <Route path='/user' element={<User/>}/>
       
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App