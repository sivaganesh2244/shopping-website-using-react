import React, { useState } from 'react'
import "./App.css"
import Mainpage from './shoppingfolder/pages/Mainpage'
import {BrowserRouter as Router, Routes,Route} from 'react-router-dom'
import Login from './shoppingfolder/pages/Login'
import WomenSection from './shoppingfolder/pages/WomenSection'
import MenSection from './shoppingfolder/pages/MenSection'
import BeautySection from './shoppingfolder/pages/BeautySection'
import KidsSection from './shoppingfolder/pages/KidsSection'
import { Gents } from './shoppingfolder/data'


const App = () => {
  const [gentsFashion,setGentsFashion]=useState(Gents)
   
  return (
    <div>
  
   <Router>
    <Routes>
      <Route path='/' element={  <Mainpage /> }/>
      <Route path='/login' element={  <Login/> }/>
      <Route path='/menSection' element={  <MenSection /> }/>
      <Route path='/womenSection' element={  <WomenSection /> }/>
      <Route path='/BeautySection' element={  <BeautySection /> }/>
      <Route path='/kidsSection' element={  <KidsSection /> }/>
    </Routes>
   </Router>

     
    </div>
  )
}

export default App
