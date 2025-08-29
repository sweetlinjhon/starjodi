import React from 'react'
import './Hero.css'

const Hero = () => {
  return (
    <div className='hero-img'>
<div className='bg-word'>
    
    <h1>Find Your Best Life Partner HERE...</h1>
    
    <form className='serch-form'> 
    
      <div className='serching-bar'>
    <input className='input-box' type='text' placeholder='Looking for a'/>
    <input  className='input-box'type='number' placeholder='20'/>
    <input  className='input-box'type='number' placeholder='30'/>
    <input  className='input-box'type='text' placeholder='Select Religion'/>
    <button className='btn'>Serch</button>
    </div>
    </form>
    
    <div className='spacial'>
    <h3>40+ Languages Offering Multilingual Choices</h3>
    <h3>480+ Castes Within India & Abroad</h3>
    <h3>3200+ Cities Across 4 countries of operation</h3>
    <h3>4 Countries Connecting beyond borders</h3>
    </div>


</div>

    </div>
  )
}

export default Hero