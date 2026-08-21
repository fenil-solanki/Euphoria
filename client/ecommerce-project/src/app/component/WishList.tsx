import { useFilterContext } from '@/context/FilterContext';
import { useUserContext } from '@/context/UserContext';
import React, { useEffect, useState } from 'react'
import { RxCross1 } from "react-icons/rx";
import WishlistProduct from './WishlistProduct';
import EmptyProductList from './EmptyProductList';


const WishList = ({ userInfo }: any) => {

   const { products } = useFilterContext();


   if (userInfo.wishlist.length === 0) {
      return <EmptyProductList image={"http://localhost:3000/heart.png"} heading={"Your wishlist is empty."} para={"You don’t have any products in the wishlist yet. You will find a lot of interesting products on our Shop page."}></EmptyProductList>
   }

   return (
      <div>

<div className='px-3 sm:px-0'>
<h3 style={{ color: "#3C4242" }} className='text-3xl font-semibold'>Wishlist</h3>
    <h4 style={{color:"#3C4242"}} className='text-2xl font-semibold mt-5'>Wishlist products</h4>
</div>
         

         <div className='my-7 md:my-10'>
         {
            userInfo.wishlist && userInfo.wishlist.length && userInfo.wishlist.map((curElem:any)=>{
               for(let i=0;i<products.length;i++){
                  if(products[i].id===curElem){
                     console.log(products[i])
                     console.log(products[i].name)
                     return <WishlistProduct product={products[i]}></WishlistProduct>
                  }
               }
            })
         }
         </div>
        

      </div>
   )
}


export default WishList