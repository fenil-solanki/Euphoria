import React from 'react'
import { useCartContext } from '@/context/CartContext';
import OrderProduct from './OrderProduct';
import EmptyProductList from './EmptyProductList';

const MyOrder = () => {

    const {userCart}=useCartContext();
    
console.log("User cart : ",userCart)


if(userCart.length===0){
   return <EmptyProductList image={"http://localhost:3000/empty-cart.png"} heading={"Your orderlist is empty."} para={"You don’t ordered any products yet."}/>

}

  return (
    <div>
<div className='px-3 sm:px-0'>
<h3 style={{color:"#3C4242"}} className='text-3xl font-semibold'>My Order</h3>
    <h4 style={{color:"#3C4242"}} className='text-2xl font-semibold mt-5'>Order Details</h4>
</div>
 

<div className='my-7 md:my-10'>
   {
      
               userCart.map((curElem:any)=>{
                  return <OrderProduct product={curElem}></OrderProduct>
               })
           }
   </div>



        
    {/* <div className='my-7'>
       <p className='text-lg font-semibold' style={{color:"#807D7E"}}>Your Name</p>
       <p style={{color:"#3C4242"}} className='mt-2 text-lg font-semibold'>userInfo.name <span style={{color:"#3C4242"}} className='text-lg font-semibold'>Change</span></p>
    </div>

    <div className='my-7'>
       <p className='text-lg font-semibold' style={{color:"#807D7E"}}>Email Address</p>
       <p style={{color:"#3C4242"}} className='mt-2 text-lg font-semibold'>userInfo.email <span style={{color:"#3C4242"}} className='text-lg font-semibold'>Change</span></p>
    </div>

    <div className='my-7'>
       <p className='text-lg font-semibold' style={{color:"#807D7E"}}>Phone Number</p>
       <p style={{color:"#3C4242"}} className='mt-2 text-lg font-semibold'>userInfo.contactno <span style={{color:"#3C4242"}} className='text-lg font-semibold'>Change</span></p>
    </div>

    <div className='my-7'>
       <p className='text-lg font-semibold' style={{color:"#807D7E"}}>Password</p>
       <p style={{color:"#3C4242"}} className='mt-2 text-lg font-semibold'>userInfo.password <span style={{color:"#3C4242"}} className='text-lg font-semibold'>Change</span></p>
    </div> */}
    </div>
  )
}

export default MyOrder