import React from 'react'
import Link from 'next/link'

const EmptyProductList = ({image,heading,para}:any) => {
  return (
    <section className='text-center px-5'>
         <img src={image} alt="Sorry, image is not available.." className='mx-auto my-10'/>
    <h3 className='text-4xl font-semibold'>{heading}</h3>
    <p style={{color:"#807D7E"}} className='text-base font-weight my-2'>{para}</p>
    <button className='bg-[#8A33FD] px-12 py-3 mt-5 mb-9 rounded-lg' style={{color:"#fff"}} ><Link href="/products">Continue Shopping</Link></button>
          </section>
  )
}

export default EmptyProductList