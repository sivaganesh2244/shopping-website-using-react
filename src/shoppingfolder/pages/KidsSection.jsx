import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

const KidsSection = () => {
    
  return (
    <div>
     <Header/>
     <h1>kids sections</h1>
       <div className='beautyContainer'>


        <div className="card">
           <img src="./assets/img.jpg"/>
           <h1>cost :2990/- </h1>
          <h5>20%off</h5>
           <div><button >Order Now</button></div>
           </div>

           <div className="card">
             <img src="./assets/toye1.jpg"/>
             <h1>cost :2000/- </h1>
          <h5>20%off</h5>
           <div><button >Order Now</button></div>
          </div>

          <div className="card">
             <img src="./assets/toye2.jpg"/>
             <h1>cost :2999/- </h1>
          <h5>20%off</h5>
           <div><button>Order Now</button></div>
          </div>
          

          
          <div className="card">
             <img src="./assets/toye3.jpg"/>
             <h1>cost :2400/- </h1>
          <h5>20%off</h5>
           <div><button >Order Now</button></div>
          </div>

          <div className="card">
             <img src="./assets/img.jpg"/>
             <h1>cost :2590/- </h1>
          <h5>20%off</h5>
           <div><button >Order Now</button></div>
          </div>
        </div>
     <Footer/>
    </div>
  )
}

export default KidsSection
