import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import Home from './Home'
import About from './About'
import Services from './Services'
import Contact from './Contact'
import NotFound from './NotFound'

const App = () => {
  return (
    <div>
      {/* Navbar hamesha rahega */}
      <Navbar /> 

      <Routes>
        {/* Home page par Hero dikhega kyunki wo Home component ke andar hai */}
        <Route path="/" element={<Home />} />
        
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />

        {/* Jab NotFound aayegi, toh sirf NotFound dikhega, Hero nahi */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </div>
  )
}

export default App