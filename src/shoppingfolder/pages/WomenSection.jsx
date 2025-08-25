import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

const WomenSection = () => {
  return (
    <div>
        <Header/>
      <h1>women section</h1>
      <div className='womenContainer'>


        <div className="card">
           <img src="./assets/women.jpg"/>
           <h1>cost :2000/- </h1>
          <h5>20%off</h5>
           <div><button  >Order Now</button></div>
           </div>

            <div className="card">
           <img src="./assets/women1.jpg"/>
           <h1>cost :2000/- </h1>
          <h5>20%off</h5>
           <div><button >Order Now</button></div>
           </div>


           <div className="card">
             <img src="./assets/women2.jpg"/>
             <h1>cost :2000/- </h1>
          <h5>20%off</h5>
           <div><button  >Order Now</button></div>
          </div>

          
          <div className="card">
             <img src="./assets/women3.jpg"/>
             <h1>cost :2000/- </h1>
          <h5>20%off</h5>
           <div><button >Order Now</button></div>
          </div>
        <div className="card">
             <img src="./assets/women.jpg"/>
             <h1>cost :2000/- </h1>
          <h5>20%off</h5>
           <div><button >Order Now</button></div>
          </div>

        </div>
      <Footer/>
    </div>
  )
}

export default WomenSection
