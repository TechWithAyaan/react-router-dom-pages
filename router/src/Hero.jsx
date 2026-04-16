import React from 'react'
import Navbar from './Navbar'
const Hero = ({ title, description }) => {
  return (
    <div>
        
        <div className="hero flex flex-col items-center justify-center h-[83vh] bg-blue-100">
        <h1 className='text-5xl font-bold text-center mt-20'>{title}</h1>
        <p className='text-center text-lg mt-4 w-[70%] mx-auto'>{description}</p>
        </div>
    </div>
  )
}

export default Hero