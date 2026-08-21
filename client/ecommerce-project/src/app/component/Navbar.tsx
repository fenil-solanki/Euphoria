"use client"

import Link from 'next/link'
import {Link as Ln, useNavigate} from 'react-router-dom';

import React,{useRef, useState} from 'react'
import {AiOutlineSearch} from 'react-icons/ai'
import {AiOutlineHeart} from 'react-icons/ai'
import {BsPersonCircle} from 'react-icons/bs'
import {BsCart2} from 'react-icons/bs'
import {CiSearch} from 'react-icons/ci'
import {AiOutlineMenu} from 'react-icons/ai'
import {usePathname, useRouter} from 'next/navigation'
import { useUserContext } from '@/context/UserContext'
import { useFilterContext } from '@/context/FilterContext'


const Navbar = () => {
  const router=useRouter();

  const [openMenu, setopenMenu] = useState(false)

 const {isLoggedIn,handleLogOut}=useUserContext()
 const {updateFilterValue,state}=useFilterContext()

 const pathname=usePathname()
 const url=pathname
  const intervalRef:any = useRef(null);
  
  const windowClick=(e:any)=>{
      if(e.target !== intervalRef.current && e.target.id!=="openmenuicon"){
        setopenMenu(false)
      }
      
  }

  if(typeof window!=="undefined"){
    window.addEventListener("click", windowClick);

  }

  const handleChange=(e:any)=>{
    // console.log(state.filters)
    const page = location.pathname;
    if(location.pathname==="/products"){
      updateFilterValue(e)
    }
  }

  const handleSubmit=(e:any)=>{
    e.preventDefault()
    console.log(e)
    if(e.target[0].value!==""){
      if(location.pathname!=="/products"){
        router.push("/products")
      }
      updateFilterValue(e)
    }

  }

  
  const handleUserLogOut=()=>{
    router.push("/")

    setTimeout(() => {
    handleLogOut()
      }, 2000);

   }

  return (
    <header>
    <div className="container mx-auto">
      <div>
          <div>
            
          </div>
      </div>
      <div className='flex flex-row my-5'>

      <div className="basis-6/12 sm:basis-3/12 lg:basis-2/12">
        <Link href="/"><img src='logo.png' className='ml-[5%] lg:ml-[0%]' alt='sorry'></img></Link>
        </div>

        <div className="sm:basis-9/12 hidden sm:block bg-[#ecf8f1] rounded-lg px-6 py-2">
      {/* <AiOutlineSearch className='inline'></AiOutlineSearch> */}
      <form onSubmit={handleSubmit} name='text'>
      <CiSearch className="inline mr-2 font-bold" size={23} width={24} height={24} style={{color:"#BEBCBD"}} />

        <input type='text' placeholder='Search for Products, Brands and More' className='bg-transparent inline w-[80%] focus:border-0 active:border-0 focus-visible:outline-none' name='text' id='text' style={{color:"#6a696a",fontSize:"14px"}}></input>
      </form>
        
        </div>

      <div className='basis-6/12 sm:basis-3/12 block md:hidden text-right pr-8 py-2'>
      {!isLoggedIn?<button className='basis-2/3 bg-[#1f83f8] rounded-md px-2 py-1 mr-2 sm:mr-1' style={{color:"#fff",fontSize:"12px"}} onClick={()=>router.push("/login")}>Login <BsPersonCircle style={{color:"#fff"}} className='ml-2.5 bg-transperant inline basis-1/3 rounded h-3 w-3'></BsPersonCircle></button>:<><AiOutlineHeart className='bg-[#F6F6F6] inline basis-1/3 rounded h-5 w-5 hover:cursor-pointer' onClick={()=>router.push("/myaccount/wishlist")}></AiOutlineHeart>
          <BsPersonCircle className='bg-[#F6F6F6] mx-[18px] inline basis-1/3 rounded h-5 w-5  hover:cursor-pointer'  onClick={()=>router.push("/myaccount/myinfo")} ></BsPersonCircle></>}
        <AiOutlineMenu className='inline hover:cursor-pointer' id='openmenuicon' onClick={()=>setopenMenu(true)}></AiOutlineMenu>
      </div>

    <div className="md:basis-3/12 hidden md:block py-2"> 
        <div className='flex flex-row justify-between px-[2%]'>
        {/* <AiOutlineHeart className='bg-[#F6F6F6] inline basis-1/3 rounded h-5 w-5'></AiOutlineHeart>
        <BsPersonCircle className='bg-[#F6F6F6] inline basis-1/3 rounded h-5 w-5'></BsPersonCircle> */}
        {
          !isLoggedIn?<button className='basis-2/3 bg-[#1f83f8] rounded-md py-1' style={{color:"#fff"}} onClick={()=>router.push("/login")}>Login <BsPersonCircle style={{color:"#fff"}} className='ml-2.5 bg-transperant inline basis-1/3 rounded h-5 w-5'></BsPersonCircle></button>:<><AiOutlineHeart className='bg-[#F6F6F6] inline basis-1/3 rounded h-5 w-5  hover:cursor-pointer' onClick={()=>router.push("/myaccount/wishlist")}></AiOutlineHeart>
          <BsPersonCircle className='bg-[#F6F6F6] inline basis-1/3 rounded h-5 w-5  hover:cursor-pointer'  onClick={()=>router.push("/myaccount/myinfo")} ></BsPersonCircle></>
        }
        
        <BsCart2 onClick={()=>router.push("/cart")} className={`${isLoggedIn?"h-5":"mt-1.5 h-6"} bg-[#F6F6F6] inline basis-1/3 rounded  hover:cursor-pointer`}></BsCart2>
        </div> 
      

      </div>

      <div ref={intervalRef} className='block fixed top-0 right-0 bg-[#fff] pt-4 pb-12 px-16  w-[280px] h-full duration-500 z-20 lg:hidden' style={{transform: openMenu===true?`translate(0px, 0px)`:`translate(560px, 0px)`}}>
        <ul className=''>
              {isLoggedIn?<li className='my-6' style={{ fontWeight: url === "/myaccount/myinfo"? '700': '500',color: url === "/myaccount/myinfo"? '#000': '#807D7E'}}><Link href="/myaccount/myinfo">Profile</Link></li>:null}
              <li className='my-6' style={{ fontWeight: url === "/signup"? '700': '500',color: url === "/signup"? '#000': '#807D7E'}}><Link href="/signup">Signup</Link></li>
              <li className='my-6' style={{ fontWeight: url === "/login"? '700': '500',color: url === "/login"? '#000': '#807D7E'}}><Link href="/login">Login</Link></li>
              <li className='my-6' style={{ fontWeight: url === "/products"? '700': '500',color: url === "/products"? '#000': '#807D7E'}}><Link href="/products">Cloths</Link></li>
              <li className='my-6' style={{ fontWeight: url === "/cart"? '700': '500',color: url === "/cart"? '#000': '#807D7E'}}><Link href="/cart">Cart</Link></li>
              <li className='my-6' style={{ fontWeight: url === "/myaccount/wishlist"? '700': '500',color: url === "/myaccount/wishlist"? '#000': '#807D7E'}}><Link href="/myaccount/wishlist">Wishlist</Link></li>
              {isLoggedIn?<li className='my-6' style={{ fontWeight:'500',color: '#807D7E'}} onClick={handleUserLogOut}>Sign out</li>:null}
              <li onClick={()=>setopenMenu(false)}>Close</li>
          </ul>
      </div>

      
      {/* <div className="md:basis-0/12 hidden lg:block">
        <ul className='flex flex-row justify-between px-6'>
            <li className='inline font-bold'><Link href="/profile">Shop</Link></li>
            <li className='inline font-medium' style={{color:"#807D7E"}}><Link href="/signup">Men</Link></li>
            <li className='inline font-medium' style={{color:"#807D7E"}}><Link href="/login">Women</Link></li>
            <li className='inline font-medium' style={{color:"#807D7E"}}><Link href="/products">Joggers</Link></li>
            <li className='inline font-medium' style={{color:"#807D7E"}}><Link href="/cart">Tshirt</Link></li>
        </ul>
      </div> */}
      
          {/* <div className="sm:basis-9/12 hidden lg:block bg-[#f0f5ff] px-6 py-2"> */}
            {/* <AiOutlineSearch className='inline'></AiOutlineSearch> */}
            {/* <CiSearch className="inline mr-2 font-bold" size={23} width={24} height={24} style={{ color: "#BEBCBD" }} /> */}

            {/* <input type='text' placeholder='Search for Products, Brands and More' className='inline w-[80%] focus:border-0 active:border-0 focus-visible:outline-none' style={{color:"#6a696a",fontSize:"14px"}}></input> */}
        {/* </div> */}
      {/* <div className="md:basis-3/12 hidden lg:block py-3"> */}
        {/* <div className='flex flex-row justify-between px-[2%]'>
        <AiOutlineHeart className='bg-[#F6F6F6] inline basis-1/3 rounded h-5 w-5'></AiOutlineHeart>
        <BsPersonCircle className='bg-[#F6F6F6] inline basis-1/3 rounded h-5 w-5'></BsPersonCircle>
        <BsCart2 className='bg-[#F6F6F6] inline basis-1/3 rounded h-5 w-5'></BsCart2>
        </div> */}
        
      {/* </div> */}


      </div>
    </div>
      <hr className='border border-[#BEBCBD] rounded-lg'/>
{
  url==="/products"?<div className='block sm:hidden py-5 px-3 bg-[#ecf8f1]'>
  <CiSearch className="inline mr-2 font-bold" size={23} width={24} height={24} style={{color:"#BEBCBD"}} />

<input type='text' name='text' placeholder='Search for Products, Brands and More' className='inline w-[80%] focus:border-0 active:border-0 focus-visible:outline-none' style={{color:"#6a696a",fontSize:"14px"}} id='text' onChange={handleChange}></input>

  </div>:null
}
      
</header>
  )
}

export default Navbar