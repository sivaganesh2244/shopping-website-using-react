import React from 'react'
import {  useNavigate } from 'react-router-dom'

const Header = () => {
   
  const navication=useNavigate();
  const loginPage=()=>{
    navication('./login')
  }
  const menPage=()=>{
    navication('./menSection')
  }
  const womenPage=()=>{
    navication('./womenSection')
  }
  const kidsPage=()=>{
    navication('./kidsSection')
  }
  const beautyPage=()=>{
    navication('./BeautySection')
  }

  
  return (
    <div className='headerSection'>
       <div className='left'> 
         <div className="title"><h2>Shopping Mall</h2></div>
       </div>
       <div className='center'> 
        <ul>
            <button onClick={menPage}><li>Men</li></button>
            <button onClick={womenPage} ><li>Women</li></button>
           <button onClick={kidsPage}><li>Childern</li></button> 
            <button onClick={beautyPage}><li>Beauty</li></button>
             <button onClick={loginPage}><li>login</li></button>
        </ul>
       </div>
       <div className="serach">
        <input type="text" placeholder='search' />
        <button>Search</button>
       </div>
       <div className='right'> 
            
           
           
       </div>
       
   
    </div>
  )
}

export default Header

