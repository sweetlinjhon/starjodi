import React from 'react'
import './Welcome.css'
import happy from "../../assets/images/happy customer1.png"
import verified from "../../assets/images/verifid1.jpg"
import qulity from "../../assets/images/quality-assurance1.png"
import help from "../../assets/images/help.jpg"


const Welcome = () => {
  return (
    <div className='section2' >
<h2 >Welcome to starjodi matrimony</h2>
<h3 className='subline'>You can register and create your profile for FREE!</h3>

<div className='happy'>
  <img src={happy} alt="" />
  <h3>Happy customer</h3>
  </div>

  <div className='happy'>
    <img src={verified } alt="" />
    <h3>100% verified profile</h3>
  </div>

  <div className='happy'>
    <img src={qulity} alt="" />
    <h3>100% quality assurance</h3>
  </div>

  <div className='happy'>
    <img src={help}alt="" />
    <h3>24*7 customer support</h3>

  </div>
    </div>
  )
}

export default Welcome