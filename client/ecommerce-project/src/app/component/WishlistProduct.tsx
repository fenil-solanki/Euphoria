import React from 'react'
import { RxCross1 } from "react-icons/rx";
import { useCartContext } from '@/context/CartContext';
import { useUserContext } from '@/context/UserContext';

const WishlistProduct = ({product}:any) => {
    console.log(product)
    const {addProductCart}=useCartContext()
  const { updateWishList } = useUserContext()


    const handleCart=()=>{
        console.log(product)
        const productPrice=product.discount_price===0?product.actual_price:product.discount_price
        console.log(productPrice)
        const cartProduct={id:product.id.concat(product.color[0]),name:product.name,price:productPrice,image:product.image,color:product.color[0],amount:1,stock:product.stock,size:product.sizes[0]}
        console.log(cartProduct)
        addProductCart(cartProduct)
      }


    return (
        <div className='px-3 py-4 md:px-8'>
            <div className='grid grid-cols-12'>
                <div className='col-span-8 lg:col-span-6'>
                    <div className='grid grid-cols-12'>
                    <RxCross1  onClick={() => updateWishList(product.id)}  style={{color:"#3C4242"}}  className='my-10'/>
                    <img src={product.image} className='col-span-4 w-[75px] h-[85px] rounded-md sm:w-[105px] sm:h-[120px] mt-2.5 sm:mt-0'></img>
                    <div className='col-span-6 pl-4 md:pl-0'>
                        <h4 style={{color:"#3C4242"}} className='text-sm mb-3	font-semibold my-1'>{product.name}</h4>
                        <ul className='block'>
                            <li className='text-sm flex item-center	text-[#3C4242] font-semibold my-1'>
                                 <strong>Color : </strong>
                                 <span className='rounded-full inline-block mx-0.5 border border-[#000] h-4 w-4 sm:mx-2 sm:h-5 sm:w-5' style={{backgroundColor:product.color[0]}}></span>
                            </li>
                        </ul>
                        
            
                        <p style={{color:"#3C4242"}} className='text-sm	font-semibold my-1'>Qty : 1</p>
                    </div>
                    </div>
                
                </div>
                <div className='col-span-4 lg:col-span-6 py-4'>
                    <div className='flex flex-col lg:flex-row justify-end content-between'>
                    <span style={{color:"#807D7E"}} className='font-medium  mx-auto mt-0 mb-1.5 lg:mb-0 lg:mt-1.5 lg:mr-20'>₹{product.discount_price===0?product.actual_price:product.discount_price}</span>
                    <button className='bg-[#8A33FD] py-2 px-2 sm:px-5 rounded-lg text-base sm:text-lg font-medium' style={{color:"#FFFFFF"}}  onClick={handleCart}>Add to cart</button>
                    </div>
                    
                </div>
            </div>
        </div>
      )
}

export default WishlistProduct