import React from 'react'
import './css/Login.css'
import {  useNavigate } from 'react-router-dom'

const Login = () => {
 

  return (
    <div className="container">
        <div className='login'>
         <div className="head">Login </div>
         <h2>Email id :</h2>
         <input type="gmail" placeholder='email@gmail.com' />
          <h2>passward :</h2>
         <input type="password" placeholder='password' />
         <h2>Conform passward :</h2>
         <input type="password" placeholder='Conform password' />
        <div><button className='logbutton'>Login</button></div>
        
       
        
        </div> 
    </div>
  )
}

export default Login
