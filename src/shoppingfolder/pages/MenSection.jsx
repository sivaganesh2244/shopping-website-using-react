import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

const MenSection = () => {
  return (
    <div>
     <Header/>
     <h1>men section</h1>
      <div className="cardContainer">
        <div className="card" >
          <img src="./assets/men.jpg"/>
          <h1>cost :2000/- </h1>
          <h5>20%off</h5>
           <div><button  >Order Now</button></div>
        
        </div>

         

         <div className="card" >
          <img src="./assets/men1.jpg"/>
          <h1>cost :1500/- </h1>
          <h5>20%off</h5>
           <div><button  >Order Now</button></div>
        
        </div>

         <div className="card" >
          <img src="./assets/men2.jpg"/>
          <h1>cost :1900/- </h1>
          <h5>20%off</h5>
           <div><button >Order Now</button></div>
        
        </div>

         <div className="card" >
          <img src="./assets/men3.jpg"/>
          <h1>cost :1800/- </h1>
          <h5>20%off</h5>
           <div><button  >Order Now</button></div>
        
        </div>
        <div className="card" >
          <img src="./assets/men.jpg"/>
          <h1>cost :2500/- </h1>
          <h5>20%off</h5>
           <div><button  >Order Now</button></div>
        
        </div>


        
      </div>
     <Footer/>
    </div>
  )
}

export default MenSection
