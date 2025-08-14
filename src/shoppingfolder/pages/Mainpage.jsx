import React from 'react'
import Header from '../components/Header'
import Banner from '../components/Banner'
import Collections from '../components/Collections'
import Footer from '../components/Footer'
import { useState } from 'react'
import {Gents} from '../data'
import womenCollection from '../components/womenCollection'





const Mainpage = () => {

 
 const [gentsFashion,setGentsFashion]=useState(Gents)

  return (
    <div>
      <Header/>
      <Banner/>
      <Collections gentsFashion={gentsFashion} />
    <womenCollection/>
      <Footer/>
      <newComponent/>
    </div>
  )
}

export default Mainpage
