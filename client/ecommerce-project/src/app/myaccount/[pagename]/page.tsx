"use client"
import React,{useState} from 'react'
import { usePathname, useRouter } from 'next/navigation'
import MyInfo from '@/app/component/MyInfo'
import { useUserContext } from '@/context/UserContext'
import { BsPersonCircle } from 'react-icons/bs'
import { BsBagCheck } from 'react-icons/bs'
import WishList from '@/app/component/WishList'
import { AiOutlineHeart } from 'react-icons/ai'
import { GoSignOut } from 'react-icons/go'
import MyOrder from '@/app/component/MyOrder'

const Page = () => {
   const {isLoggedIn,userInfo,handleLogOut,updateUserData}=useUserContext()
   const router=useRouter()
    const pathname=usePathname()
    const url=pathname
    const substringToRemove = '/myaccount/';
    const pagename = url.split(substringToRemove).join('');
   const [selectedLi, setselectedLi] = useState(pagename)

   const handleUserLogOut=()=>{
    router.push("/")

    setTimeout(() => {
    handleLogOut()
      }, 2000);

   }
  
    
    if(isLoggedIn===false){
        return( 
        <div className='container mx-auto'>
           <div>Login to see your profile</div>
           <button onClick={()=>router.push("/login")}>Login</button>
            </div>
       )
    }
       return (
        <div>
          {/* <p>Home{'>'}PersonalInfo</p> */}
          <div className='container mx-auto py-8 md:px-4 lg:px-0'>
                <div className='grid grid-cols-12'>
                   <div className='col-span-12 sm:col-span-3 px-2 md:px-0'>
                      <h3 className='text-2xl md:text-3xl font-semibold' style={{color:"#3C4242"}}>Hello {userInfo.name.split(" ")[0]}</h3>
                      <p style={{color:"#807D7E"}} className='text-sm	 font-normal mt-3'>Welcome to your Account</p>
    
                      <div className='mt-9'>
                         <ul className='grid grid-cols-4 px-2.5 sm:px-0'>
                            <li style={{color:"#807D7E"}} onClick={()=>router.push("/myaccount/myorder")} className={`${selectedLi==="myorder"?"border-l-4 border-neutral-700":null} col-span-2 sm:col-span-4 inline sm:block text-lg font-medium my-4 px-3 md:px-6 hover:cursor-pointer`}><BsBagCheck className='inline mr-4'></BsBagCheck>My orders</li>
                            <li style={{color:"#807D7E"}} onClick={()=>router.push("/myaccount/wishlist")} className={`${selectedLi==="wishlist"?"border-l-4 border-neutral-700":null} col-span-2 sm:col-span-4 inline sm:block text-lg font-medium my-4 px-3 md:px-6 hover:cursor-pointer`}><AiOutlineHeart className='inline mr-4'></AiOutlineHeart> Wishlist</li>
                            <li style={{color:"#807D7E"}} onClick={()=>router.push("/myaccount/myinfo")} className={`${selectedLi==="myinfo"?"border-l-4 border-neutral-700":null} col-span-2 sm:col-span-4 inline sm:block text-lg font-medium my-4 px-3 md:px-6 hover:cursor-pointer`}>
              <BsPersonCircle className='bg-[#F6F6F6] inline mr-4 basis-1/3 rounded h-5 w-5'></BsPersonCircle>
                               My info</li>
                            <li style={{color:"#807D7E"}} className=' col-span-2 sm:col-span-4 inline sm:block text-lg font-medium my-4 px-3 md:px-6 hover:cursor-pointer'  onClick={handleUserLogOut}><GoSignOut className='inline mr-4'></GoSignOut>Sign out</li>
                         </ul>
                      </div>
                   </div>
                   <div className='col-span-12 sm:col-span-9 py-8 sm:py-0'>
    
    
                      {
                         pagename==="myinfo"?<MyInfo userInfo={userInfo} updateUserData={updateUserData}></MyInfo>:null
                      }
    
                      {
                         pagename==="wishlist"?<WishList userInfo={userInfo}></WishList>:null
                      }

                      {
                        pagename==="myorder"?<MyOrder></MyOrder>:null
                      }
    
    
                      
    
                   </div>
                </div>
          </div>
          </div>
       )
}

export default Page