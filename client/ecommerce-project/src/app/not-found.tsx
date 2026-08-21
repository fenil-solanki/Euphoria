import React from 'react'
import Link from 'next/link'
import Navbar from './component/Navbar'
import Footer from './component/Footer'

const NotFound = () => {
  return (
    <>
      <Navbar></Navbar>
      <div className='container mx-auto'>
    <div className='p-10 text-center'>
    <img className='mx-auto' src="not-found.png" alt="" />
      <h3 className='text-center text-4xl font-semibold'>Oops! Page not found</h3>
      <p className='text-center font-normal	text-sm	mt-2' style={{color:"#807D7E"}}>The page you are looking for might have been removed or temporarily unavailable.</p>
<button className='bg-[#8A33FD] px-12 py-3 mt-5 mb-9 rounded-lg mx-auto' style={{color:"#fff"}} ><Link href="/">Back to HomePage</Link></button>
    </div>
      
      </div>

      <Footer></Footer>
    </>
    
  )
}

export default NotFound