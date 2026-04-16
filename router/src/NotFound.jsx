import React from 'react'

const NotFound = () => {
  return (
    <div>
        <div className="not h-[83vh] w-[100%] flex flex-col items-center justify-center bg-red-100">
        <h1 className='text-5xl font-bold text-center mt-20'>404 - Page Not Found</h1>
        <p className='text-center text-lg mt-4 w-[70%] mx-auto'>The page you are looking for does not exist. Please check the URL or return to the homepage.</p>
        </div>
    </div>
  )
}

export default NotFound