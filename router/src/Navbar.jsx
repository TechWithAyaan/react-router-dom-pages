import React from 'react'
import About from './About';
import Services from './Services';
import Contact from './Contact';
import NotFound from './NotFound';
import Home from './Home';
import { Routes, Route, Link } from 'react-router-dom';
const Navbar = () => {
let list = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" }
  ];
  return (
    <>
    <div>
        <header className='w-full h-16 bg-blue-800 text-white   flex items-center justify-between px-10'>
        <h1 className='text-3xl font-bold cursor-pointer'>Ayaan Developer</h1>
<ul className='flex gap-16 font-semibold cursor-pointer text-lg'>
{list.map((item) => (
  <li  key={item.path}>
    <Link to={item.path}>{item.name}</Link>
  </li>
))}
</ul>
        </header>
    </div>
    {/* <Routes>

  <Route path="/" element={<Home/>} />
  <Route path="/about" element={<About/>} />
  <Route path="/services" element={<Services/>} />
  <Route path="/contact" element={<Contact/>} />

  <Route path="*" element={<NotFound/>} />
</Routes> */}
    </>
  )
}

export default Navbar