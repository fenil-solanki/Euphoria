"use client"
import React from 'react'
import { useUserContext } from '@/context/UserContext';
import { useCartContext } from '@/context/CartContext';

const page = () => {

    const { userInfo } = useUserContext();
    const {userCart,subtotal,shipping}=useCartContext();

    const handleSubmit = (e: any) => {
        e.preventDefault();
    }
    return (
        <section className='container mx-auto'>
            <div className='p-3'>
            <h2 style={{color:"#807D7E"}} className='text-lg font-medium'>Home {">"} Cart {">"} <span style={{color:"#3C4242"}}>Check Out</span></h2>
        </div>
        
            <div className='grid grid-cols-12 py-8 px-2 sm:px-4 md:px-0'>
                <div className='col-span-12 md:col-span-8 px-0 md:px-4 xl:px-0'>
                    <div className='border-l-[6px] border-[#8A33FD]'>
                        <h2 className='text-3xl inline ml-4 md:ml-6 font-semibold sm:text-4xl' style={{ color: "#3C4242" }}>Checkout</h2>
                    </div>
                    <h3 className='my-3 text-2xl font-semibold' style={{color:"#3C4242"}}>Billing Details</h3>
                    <div className='py-2.5'>

                        <form onSubmit={handleSubmit}>
                            <div className='grid grid-cols-12 my-4'>

                                <div className='col-span-12 sm:col-span-6'>
                                    <label className='block text-base font-semibold' style={{color:"#3C4242"}} htmlFor="">First Name</label>
                                    <input type="text" className="text-sm font-normal w-[80%] py-3 px-2 focus-visible:outline-none" style={{color:"#807D7E"}} placeholder='First Name' />
                                </div>
                                <div className='col-span-12 sm:col-span-6'>
                                    <label className='block text-base font-semibold' style={{color:"#3C4242"}} htmlFor="">Last Name</label>
                                    <input type="text" className="text-sm font-normal w-[80%] py-3 px-2 focus-visible:outline-none" style={{color:"#807D7E"}} placeholder='Last Name' />
                                </div>
                            </div>

                            <div className='grid grid-cols-12 my-4'>

                                <div className='col-span-12 sm:col-span-6'>
                                    <label className='block text-base font-semibold' style={{color:"#3C4242"}} htmlFor="">Country / Region*</label>
                                    <input type="text" className="text-sm font-normal w-[80%] py-3 px-2 focus-visible:outline-none" style={{color:"#807D7E"}} placeholder='Country / Region' />
                                </div>
                                <div className='col-span-12 sm:col-span-6'>
                                    <label className='block text-base font-semibold' style={{color:"#3C4242"}} htmlFor="">Company Name</label>
                                    <input type="text" className="text-sm font-normal w-[80%] py-3 px-2 focus-visible:outline-none" style={{color:"#807D7E"}} placeholder='Company (optional)' />
                                </div>

                            </div>

                            <div className='grid grid-cols-12 my-4'>

                                <div className='col-span-12 sm:col-span-6'>
                                    <label className='block text-base font-semibold' style={{color:"#3C4242"}} htmlFor="">Street Address*</label>
                                    <input type="text" className="text-sm font-normal w-[80%] py-3 px-2 focus-visible:outline-none" style={{color:"#807D7E"}} placeholder='House number and street name' />
                                </div>
                                <div className='col-span-12 sm:col-span-6'>
                                    <label className='block text-base font-semibold' style={{color:"#3C4242"}} htmlFor="">Apt, suite, unit</label>
                                    <input type="text" className="text-sm font-normal w-[80%] py-3 px-2 focus-visible:outline-none" style={{color:"#807D7E"}} placeholder='apartment, suite, unit, etc. (optional)' />
                                </div>

                            </div>

                            <div className='grid grid-cols-12 my-4'>
                                <div className='col-span-12 sm:col-span-4'>
                                    <label className='block text-base font-semibold' style={{color:"#3C4242"}} htmlFor="">City*</label>
                                    <input type="text" className="text-sm font-normal w-[80%] py-3 px-2 focus-visible:outline-none" style={{color:"#807D7E"}} placeholder='Town / City' />
                                </div>
                                <div className='col-span-12 sm:col-span-4'>
                                    <label className='block text-base font-semibold' style={{color:"#3C4242"}} htmlFor="">State*</label>
                                    <input type="text" className="text-sm font-normal w-[80%] py-3 px-2 focus-visible:outline-none" style={{color:"#807D7E"}} />
                                </div>
                                <div className='col-span-12 sm:col-span-4'>
                                    <label className='block text-base font-semibold' style={{color:"#3C4242"}} htmlFor="">Postal Code*</label>
                                    <input type="text" className="text-sm font-normal w-[80%] py-3 px-2 focus-visible:outline-none" style={{color:"#807D7E"}} placeholder='Postal Code' />
                                </div>
                            </div>


                            <div className='my-4'>
                                <label className='block text-base font-semibold' style={{color:"#3C4242"}} htmlFor="">Phone*</label>
                                <input type="text" className="text-sm font-normal w-[80%] py-3 px-2 focus-visible:outline-none" style={{color:"#807D7E"}} placeholder='Phone' />
                            </div>
                            <button className='bg-[#8A33FD] px-8 py-2 mt-5 mb-4 block rounded-lg' style={{ color: "#fff" }}>Continue to delivery</button>
                            <input type="checkbox" id="" name="" className='checkTick h-[14px] w-[14px] inline' value="" />
                        <p style={{ color: "#3C4242" }} className='text-base ml-2 font-normal inline'>Subscribe to our monthly newsletter</p>
                        </form>
                        

                    </div>

                </div>
                <div className='col-span-12 md:col-span-4 py-12 md:py-20 '>

                    <h3 className='text-2xl	font-semibold' style={{color:"#3C4242"}}>Order Summary</h3>
                    <div className='py-4'>
                        {
                        userCart.map((curElem:any)=>{
                            return(
                                <div className='grid grid-cols-12 my-6'>
                                    <img src={curElem.image} className="col-span-3" alt="" />
                                    <div className='col-span-6 py-1 sm:py-5 md:py-1 lg:py-5 px-2.5'>
                                        <span className='block text-lg	sm:text-2xl	md:text-sm font-bold my-2' style={{color:"#3C4242"}}>{curElem.name}<span style={{color:"#807D7E"}}> x {curElem.amount}</span></span>
                                        <span className='inline text-lg	sm:text-2xl md:text-sm font-bold my-2 md:my-0' style={{color:"#3C4242"}}>
                                            Color : 
                                        </span>
                                        <span className='rounded-full inline-block mx-0.5 border border-[#000] h-4 w-4 sm:mx-2 sm:h-5 sm:w-5' style={{backgroundColor:curElem.color}}></span> 
                                        

                                    </div>
                                    <div className='col-span-3 py-5 text-center'>
                                    <span className=' text-lg	sm:text-2xl	md:text-sm font-bold ' style={{color:"#807D7E"}}>₹ {curElem.price}</span>

                                    </div>
                                </div>
                            )
                        })
                        }
                    </div>

                    <div className='px-4'>
                       <ul>
                        <li style={{color:"#3C4242"}} className='text-xl md:text-lg font-bold my-2.5'>Subtotal <span style={{color:"#807D7E"}}>( 3 items )</span> <span className='float-right' style={{color:"#3C4242"}}>₹{subtotal}</span></li>
                        <li style={{color:"#3C4242"}} className='text-xl md:text-lg font-bold'>Savings <span className='float-right' style={{color:"#3C4242"}}>₹30.00</span></li>
                        <li style={{color:"#3C4242"}} className='text-xl md:text-lg font-bold my-5'>Shipping <span className='float-right' style={{color:"#3C4242"}}>₹{shipping}</span></li>
                        <li style={{color:"#3C4242"}} className='text-xl md:text-lg font-bold'>Total <span className='float-right' style={{color:"#3C4242"}}>₹{shipping+subtotal}</span></li>
                       </ul>
                        
                    </div>
                </div>
            </div>
        </section>
    )
}

export default page