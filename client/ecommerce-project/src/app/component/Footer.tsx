import React from 'react'
import {BiLogoFacebook, BiLogoTwitter,BiLogoInstagram,BiLogoLinkedin} from 'react-icons/bi'

const Footer = () => {
  return (
    <footer className='top-full sticky hidden md:block'>
    <div className='py-8 md:px-8 lg:px-0 bg-[#3C4242]' style={{color:"white"}}>
        
            <div className='py-8 px-0 lg:px-8 xl:px-0 container mx-auto'>
                <div className='grid grid-cols-5'>
                    <div>
                        <h3 className='font-bold md:text-2xl lg:text-3xl'>Need Help</h3>
                        <ul className='py-3'>
                            <li className="my-5 font-medium md:text-sm	lg:text-base" style={{color:"#F6F6F6"}}>Contact Us</li>
                            <li className="my-5 font-medium md:text-sm	lg:text-base" style={{color:"#F6F6F6"}}>Track Order</li>
                            <li className="my-5 font-medium md:text-sm	lg:text-base" style={{color:"#F6F6F6"}}>Returns & Refunds</li>
                            <li className="my-5 font-medium md:text-sm	lg:text-base" style={{color:"#F6F6F6"}}>FAQ's</li>
                            <li className="my-5 font-medium md:text-sm	lg:text-base" style={{color:"#F6F6F6"}}>Career</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className='font-bold md:text-2xl lg:text-3xl'>Company</h3>
                        <ul className='py-3'>
                            
                        <li className="my-5 font-medium md:text-sm	lg:text-base" style={{color:"#F6F6F6"}}>About Us</li>
                            <li className="my-5 font-medium md:text-sm	lg:text-base" style={{color:"#F6F6F6"}}>euphoria Blog</li>
                            <li className="my-5 font-medium md:text-sm	lg:text-base" style={{color:"#F6F6F6"}}>euphoriastan</li>
                            <li className="my-5 font-medium md:text-sm	lg:text-base" style={{color:"#F6F6F6"}}>Collaboration</li>
                            <li className="my-5 font-medium md:text-sm	lg:text-base" style={{color:"#F6F6F6"}}>Media</li>
                        </ul>

                    </div>
                    <div>
                        <h3 className='font-bold md:text-2xl lg:text-3xl'>More Info</h3>
                        <ul className='py-3'>
                        <li className="my-5 font-medium md:text-sm	lg:text-base" style={{color:"#F6F6F6"}}>Term and Conditions</li>
                            <li className="my-5 font-medium md:text-sm	lg:text-base" style={{color:"#F6F6F6"}}>Privacy Policy</li>
                            <li className="my-5 font-medium md:text-sm	lg:text-base" style={{color:"#F6F6F6"}}>Shipping Policy</li>
                            <li className="my-5 font-medium md:text-sm	lg:text-base" style={{color:"#F6F6F6"}}>Sitemap</li>
                            </ul>
                    </div>
                    <div className='col-span-2'>
                    <h3 className='font-bold md:text-2xl lg:text-3xl'>Location</h3>
                        <ul className='py-3'>
                        <li className="my-5 font-medium md:text-sm	lg:text-base" style={{color:"#F6F6F6"}}>support@euphoria.in</li>
                            <li className="my-5 font-medium md:text-sm	lg:text-base" style={{color:"#F6F6F6"}}>Eklingpura Chouraha, Ahmedabad Main Road</li>
                            <li className="my-5 font-medium md:text-sm	lg:text-base" style={{color:"#F6F6F6"}}>(NH 8- Near Mahadev Hotel) Udaipur, India- 313002</li>
                            </ul>
                    </div>
                </div>

                    <div className='grid grid-cols-2'>
                        <div className='mt-auto mb-0'>
                            <button className='h-[37px] w-[37px] bg-[#fff] mx-2 rounded-lg'><BiLogoFacebook className='mx-auto' size={20} style={{color:"#2A2F2F"}}></BiLogoFacebook></button>
                            <button className='h-[37px] w-[37px] bg-[#fff] mx-2 rounded-lg'><BiLogoInstagram className='mx-auto' size={20} style={{color:"#2A2F2F"}}></BiLogoInstagram></button>
                            <button className='h-[37px] w-[37px] bg-[#fff] mx-2 rounded-lg'><BiLogoTwitter className='mx-auto' size={20} style={{color:"#2A2F2F"}}></BiLogoTwitter></button>
                            <button className='h-[37px] w-[37px] bg-[#fff] mx-2 rounded-lg'><BiLogoLinkedin className='mx-auto' size={20} style={{color:"#2A2F2F"}}></BiLogoLinkedin></button>
                        </div>
                        <div className='md:px-3 lg:px-7'>
                                <h3 className='text-2xl	font-bold'>Download The App</h3>
                                <div className='grid grid-cols-2 gap-2 mt-5'>
                                <div className='grid grid-cols-3 bg-[#404040] rounded-lg'>
                                    <img src="play-store.png" className='col-span-1 mx-auto mt-2.5' alt="" />
                                    <div className='col-span-2'>
                                    <span className='text-xs font-normal'>android app on</span>
                                    <p className='text-lg font-normal'>Google Play</p>
                                    </div>
                                    
                                </div>
                                <div className='grid grid-cols-3 bg-[#404040] rounded-lg'>
                                    <img src="app-store.png"  className='col-span-1 mx-auto mt-2.5'alt="" />
                                    <div className='col-span-2'>
                                    <span className='text-xs font-normal'>Available on the</span>
                                    <p className='text-lg font-normal'>App Store</p>
                                    </div>
                                </div>
                                </div>
                        </div>
                    </div>
            </div>

            <h3 className='font-medium text-lg text-center mt-7'>Copyright © 2023 Euphoria Folks Pvt Ltd. All rights reserved.</h3>
    </div>
</footer>
  )
}

export default Footer