import React from 'react'

const Header = () => {
  return (
    <div className='headerSection'>
       <div className='left'> 
         <div className="title"><h2>Shopping Mall</h2></div>
       </div>
       <div className='center'> 
        <ul>
            <button><li>Men</li></button>
            <button><li>Women</li></button>
           <button><li>Childern</li></button> 
            <button><li>Beauty</li></button>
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

