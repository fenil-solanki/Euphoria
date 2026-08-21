"use client"
import React, { useRef } from 'react'
import { useUserContext } from '@/context/UserContext'
import { FcLike } from 'react-icons/fc'
import { AiOutlineHeart } from 'react-icons/ai'

const InLimeLight = () => {
    const {isLoggedIn,updateWishList,userInfo}=useUserContext()
    const intervalRef2: any = useRef(null);
    return (
    
    <section className='container mx-auto pt-16'>
      <div className='pl-2 sm:pl-3 md:pl-4 lg:pl-0'>

<div className='border-2 sm:border-4 border-[#8A33FD] rounded-lg inline mr-4 sm:mr-8 lg:mr-12'></div>
          <div className=' inline'>
          <h2 className='font-medium text-3xl inline md:font-semibold md:text-4xl' style={{color:"#3C4242"}}>In The Limelight</h2>

          </div>
          </div>
        <div className='py-8'>
            <div className='grid grid-cols-2 gap-2 px-8 sm:px-4 md:px-7 sm:grid-cols-4 sm:gap-3 lg:gap-2 lg:px-0 '>

                <div className='mb-8'>
                    {
                          isLoggedIn ? <div className='absolute pt-3 pl-2'>
                            <div className='absolute p-2.5 rounded-full bg-[#fff]' id='likebtn' ref={intervalRef2}>
                              {isLoggedIn ? userInfo.wishlist.includes("") ? <FcLike onClick={() => updateWishList("")} id='likeicon' /> : <AiOutlineHeart id='likeicon' onClick={() => updateWishList("")}></AiOutlineHeart> : null}
                            </div>
                          </div> : null
                        }
                    <img src="inlimelight-1.png" alt="Sorry" />
                    <div className="grid grid-cols-3 sm:mt-2 lg:mt-0">
                        <div className='col-span-2'>
                            <p className="font-bold text-lg sm:text-xs sm:font-semibold lg:font-bold lg:text-lg" style={{color:"#2A2F2F"}}>Shirts</p>
                        <span className='text-sm font-medium sm:text-xs sm:font-normal sm:text-xs sm:font-normal lg:text-sm lg:font-medium' style={{color:"#7F7F7F"}}>Explore Now!</span>
                        </div>
                        <div>
<p className='mt-1.5 sm:mt-4  font-bold text-sm sm:font-semibold sm:text-xs sm:mt-3 md:text-sm lg:mt-4 lg:font-bold lg:text-sm' style={{color:"#3C4242"}}>$123.00</p>
</div>
                    </div>
                </div>

                <div className='mb-8'>
                    {
                          isLoggedIn ? <div className='absolute pt-3 pl-2'>
                            <div className='absolute p-2.5 rounded-full bg-[#fff]' id='likebtn' ref={intervalRef2}>
                              {isLoggedIn ? userInfo.wishlist.includes("") ? <FcLike onClick={() => updateWishList("")} id='likeicon' /> : <AiOutlineHeart id='likeicon' onClick={() => updateWishList("")}></AiOutlineHeart> : null}
                            </div>
                          </div> : null
                        }
                    <img src="inlimelight-2.png" alt="Sorry" />
                    <div className="grid grid-cols-3 sm:mt-2 lg:mt-0">
                        <div className='col-span-2'>
                            <p className="font-bold text-lg sm:text-xs sm:font-semibold lg:font-bold lg:text-lg" style={{color:"#2A2F2F"}}>Shirts</p>
                        <span className='text-sm font-medium sm:text-xs sm:font-normal lg:text-sm lg:font-medium' style={{color:"#7F7F7F"}}>Explore Now!</span>
                        </div>
                        <div>
<p className='mt-1.5 sm:mt-4  font-bold text-sm sm:font-semibold sm:text-xs sm:mt-3 md:text-sm lg:mt-4 lg:font-bold lg:text-sm' style={{color:"#3C4242"}}>$123.00</p>
</div>
                    </div>
                </div>

                <div className='mb-8'>
                    {
                          isLoggedIn ? <div className='absolute pt-3 pl-2'>
                            <div className='absolute p-2.5 rounded-full bg-[#fff]' id='likebtn' ref={intervalRef2}>
                              {isLoggedIn ? userInfo.wishlist.includes("") ? <FcLike onClick={() => updateWishList("")} id='likeicon' /> : <AiOutlineHeart id='likeicon' onClick={() => updateWishList("")}></AiOutlineHeart> : null}
                            </div>
                          </div> : null
                        }
                    <img src="inlimelight-3.png" alt="Sorry" />
                    <div className="grid grid-cols-3 sm:mt-2 lg:mt-0">
                        <div className='col-span-2'>
                            <p className="font-bold text-lg sm:text-xs sm:font-semibold lg:font-bold lg:text-lg" style={{color:"#2A2F2F"}}>Shirts</p>
                        <span className='text-sm font-medium sm:text-xs sm:font-normal lg:text-sm lg:font-medium' style={{color:"#7F7F7F"}}>Explore Now!</span>
                        </div>
                        <div>
<p className='mt-1.5 sm:mt-4 font-bold text-sm sm:font-semibold sm:text-xs sm:mt-3 md:text-sm lg:mt-4 lg:font-bold lg:text-sm' style={{color:"#3C4242"}}>$123.00</p>
</div>
                    </div>
                </div>

                <div className='mb-8'>
                    {
                          isLoggedIn ? <div className='absolute pt-3 pl-2'>
                            <div className='absolute p-2.5 rounded-full bg-[#fff]' id='likebtn' ref={intervalRef2}>
                              {isLoggedIn ? userInfo.wishlist.includes("") ? <FcLike onClick={() => updateWishList("")} id='likeicon' /> : <AiOutlineHeart id='likeicon' onClick={() => updateWishList("")}></AiOutlineHeart> : null}
                            </div>
                          </div> : null
                        }
                    <img src="inlimelight-4.png" alt="Sorry" />
                    <div className="grid grid-cols-3 sm:mt-2 lg:mt-0">
                        <div className='col-span-2'>
                            <p className="font-bold text-lg sm:text-xs sm:font-semibold lg:font-bold lg:text-lg" style={{color:"#2A2F2F"}}>Shirts</p>
                        <span className='text-sm font-medium sm:text-xs sm:font-normal lg:text-sm lg:font-medium' style={{color:"#7F7F7F"}}>Explore Now!</span>
                        </div>
                        <div>
<p className='mt-1.5 sm:mt-4  font-bold text-sm sm:font-semibold sm:text-xs sm:mt-3 md:text-sm lg:mt-4 lg:font-bold lg:text-sm' style={{color:"#3C4242"}}>$123.00</p>
</div>
                    </div>
                </div>
                
            </div>
        </div>
    </section>
  )
}

export default InLimeLight

{/* <div>
<p className='mt-4 font-bold text-sm sm:font-semibold sm:text-xs sm:mt-3 md:text-sm lg:mt-4 lg:font-bold lg:text-sm' style={{color:"#3C4242"}}>$123.00</p>
</div> */}