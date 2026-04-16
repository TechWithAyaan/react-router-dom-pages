
import React from 'react'
import "./App.css"

import Hero from './Hero'
import Footer from './Footer'


const Contact = () => {
  return (
    <div>
        <div className="change">

            <Hero title="Contact Us" description="Have questions or want to get in touch with us? Fill out the form below and our team will get back to you as soon as possible ."/>
            <Footer/>
        </div>
    </div>
  )
}

export default Contact