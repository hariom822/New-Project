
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
function App() {
  const [count, setCount] = useState(0)
  return (
    <>
      <BrowserRouter>
      <Header/>
      <Routes>
        <Route path='/' element={<Header/>}/>
        <Route path='/singup' element={<Singup/>}/>
        <Route path='/login' element={<Login/>}/>
       <Route path='/showall' element={<Showall/>}/>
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