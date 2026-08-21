import React from 'react'

const TopBrands = () => {
  return (
    <section className='container mx-auto pt-10 sm:pt-12 md:pt-14 rounded-lg' style={{backgroundColor:"#3C4242"}}>
        <div style={{color:"white"}} className='text-center'>

            
            <h2 className='font-semibold sm:font-extrabold text-3xl	sm:text-5xl'>Top Brands Deal</h2>
            <p className='text-xl sm:text-2xl font-normal mt-2.5'>Up To <span style={{color:"#FBD103"}}>60%</span> off on brands</p>
        </div>
        <div className='grid grid-cols-5 mx-auto px-2 sm:px-16'>
            <div className='mx-auto rounded-lg px-3 py-4 md:px-7 md:py-8 flex justify-center items-center flex-col bg-[#fff] h-[35%]  w-[90%] my-[25%]' style={{backgroundColor:"white"}}>
                <img src="brand-1.png" alt="" />
            </div>
            <div className='mx-auto rounded-lg px-3 py-4 md:px-7 md:py-8 flex justify-center items-center flex-col bg-[#fff] h-[35%]  w-[90%] my-[25%]' style={{backgroundColor:"white"}}>
                <img src="brand-2.png" alt="" />
            </div>
            <div className='mx-auto rounded-lg px-3 py-4 md:px-7 md:py-8 flex justify-center items-center flex-col bg-[#fff] h-[35%]  w-[90%] my-[25%]' style={{backgroundColor:"white"}}>
                <img src="brand-3.png" alt="" />
            </div>
            <div className='mx-auto rounded-lg px-3 py-4 md:px-7 md:py-8 flex justify-center items-center flex-col bg-[#fff] h-[35%]  w-[90%] my-[25%]' style={{backgroundColor:"white"}}>
                <img src="brand-4.png" alt="" />
            </div>
            <div className='mx-auto rounded-lg px-3 py-4 md:px-7 md:py-8 flex justify-center items-center flex-col bg-[#fff] h-[35%]  w-[90%] my-[25%]' style={{backgroundColor:"white"}}>
                <img src="brand-5.png" alt="" />
            </div>
        </div>
    </section>
  )
}

export default TopBrands