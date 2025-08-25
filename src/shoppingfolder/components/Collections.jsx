import React from 'react'
import {  useNavigate } from 'react-router-dom'



const Collections = () => {
  // const{ title,image,image1,image2,image3,image4,image5,image6,image7,image8,image9,image10,image11,image16,image13,image14,image15}=props.gentsFashion
   
  
  const navication=useNavigate();
   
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
    <div className='collectionSection'>
      <h1>Gents Section</h1>
      <div className="cardContainer">
        <div className="card" >
          <img src="./assets/men.jpg"/>
           <div><button onClick={menPage} >Show more</button></div>
        
        </div>

         

         <div className="card" >
          <img src="./assets/men1.jpg"/>
           <div><button onClick={menPage} >Show more</button></div>
        
        </div>

         <div className="card" >
          <img src="./assets/men2.jpg"/>
           <div><button onClick={menPage} >Show more</button></div>
        
        </div>

         <div className="card" >
          <img src="./assets/men3.jpg"/>
           <div><button onClick={menPage} >Show more</button></div>
        
        </div>
        <div className="card" >
          <img src="./assets/men.jpg"/>
           <div><button onClick={menPage} >Show more</button></div>
        
        </div>


        
      </div>
 <h1>Women Section</h1>
      <div className='womenContainer'>


        <div className="card">
           <img src="./assets/women.jpg"/>
           <div><button onClick={womenPage} >Show more</button></div>
           </div>

            <div className="card">
           <img src="./assets/women1.jpg"/>
           <div><button onClick={womenPage} >Show more</button></div>
           </div>


           <div className="card">
             <img src="./assets/women2.jpg"/>
           <div><button onClick={womenPage} >Show more</button></div>
          </div>

          
          <div className="card">
             <img src="./assets/women3.jpg"/>
           <div><button onClick={womenPage}>Show more</button></div>
          </div>
        <div className="card">
             <img src="./assets/women.jpg"/>
           <div><button onClick={womenPage}>Show more</button></div>
          </div>

        </div>
 <h1>Beauty Section</h1>


        <div className='beautyContainer'>


        <div className="card">
           <img src="./assets/beauty.jpg"/>
           <div><button onClick={beautyPage}>Show more</button></div>
           </div>

           <div className="card">
             <img src="./assets/beauty1.jpg"/>
           <div><button onClick={beautyPage}>Show more</button></div>
          </div>

          <div className="card">
             <img src="./assets/beauty2.jpg"/>
           <div><button onClick={beautyPage}>Show more</button></div>
          </div>
          

          
          <div className="card">
             <img src="./assets/beauty3.jpg"/>
           <div><button onClick={beautyPage}>Show more</button></div>
          </div>

          <div className="card">
             <img src="./assets/beauty.jpg"/>
           <div><button onClick={beautyPage}>Show more</button></div>
          </div>
        

        </div>
        
  
<h1>Kids Section</h1>
  
       <div className='beautyContainer'>


        <div className="card">
           <img src="./assets/img.jpg"/>
           <div><button onClick={kidsPage}>Show more</button></div>
           </div>

           <div className="card">
             <img src="./assets/toye1.jpg"/>
           <div><button onClick={kidsPage}>Show more</button></div>
          </div>

          <div className="card">
             <img src="./assets/toye2.jpg"/>
           <div><button onClick={kidsPage}>Show more</button></div>
          </div>
          

          
          <div className="card">
             <img src="./assets/toye3.jpg"/>
           <div><button onClick={kidsPage}>Show more</button></div>
          </div>

          <div className="card">
             <img src="./assets/img.jpg"/>
           <div><button onClick={kidsPage}>Show more</button></div>
          </div>
        </div>

    </div>     
         
  )
}

export default Collections
