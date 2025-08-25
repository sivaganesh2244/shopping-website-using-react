import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'


const BeautySection = (props) => {
  

  return (
    <div>
      <Header/>
      <h1>beautey section</h1>
      <div className='beautyContainer'>


        <div className="card">
           <img src="./assets/beauty.jpg"/>
           <h1>cost :1999/- </h1>
          <h5>20%off</h5>
           <div><button >Order Now</button></div>
           </div>

           <div className="card">
             <img src="./assets/beauty1.jpg"/>
             <h1>cost :1599/- </h1>
          <h5>20%off</h5>
           <div><button >Order Now</button></div>
          </div>

          <div className="card">
             <img src="./assets/beauty2.jpg"/>
             <h1>cost :1499/- </h1>
          <h5>20%off</h5>
           <div><button >Order Now</button></div>
          </div>
          

          
          <div className="card">
             <img src="./assets/beauty3.jpg"/>
             <h1>cost :2999/- </h1>
          <h5>20%off</h5>
           <div><button >Order Now</button></div>
          </div>

          <div className="card">
             <img src="./assets/beauty.jpg"/>
             <h1>cost :1999/- </h1>
          <h5>20%off</h5>
           <div><button>Order Now</button></div>
          </div>
        

        </div>

      <Footer/>
    </div>
  )
}

export default BeautySection
