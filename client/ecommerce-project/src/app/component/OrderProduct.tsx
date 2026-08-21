import { useRouter } from 'next/navigation'
import React from 'react'

const OrderProduct = ({product}:any) => {
    console.log(product)
    const productId=product.id.substring(0, product.id.length - 7)
    const router=useRouter();
  return (
    <div className='px-3 py-4 md:px-8'>
        <div className='grid grid-cols-12'>
            <div className='col-span-8 lg:col-span-6'>
                <div className='grid grid-cols-12'>
                <img src={product.image} className='col-span-4 w-[75px] h-[85px] rounded-md sm:w-[105px] sm:h-[120px] mt-2.5 sm:mt-0'></img>
                <div className='col-span-8 pl-4 md:pl-0'>
                    <h4 style={{color:"#3C4242"}} className='text-sm mb-3	font-semibold my-1'>{product.name}</h4>
                    <ul className='block'>
                        <li className='text-sm flex item-center	text-[#3C4242] font-semibold my-1'>
                             <strong>Color : </strong>
                             <span className='rounded-full inline-block mx-0.5 border border-[#000] h-4 w-4 sm:mx-2 sm:h-5 sm:w-5' style={{backgroundColor:product.color}}></span>
                        </li>
                        <li style={{color:"#3C4242"}} className='text-sm font-semibold my-1'>Qty : {product.amount}</li>
                        <li style={{color:"#807D7E"}} className='text-sm font-semibold my-1'>Total : ₹{product.price*product.amount}</li>
                    </ul>
                    
                </div>
                </div>
            
            </div>
            <div className='col-span-4 lg:col-span-6 py-4'>
                <button className='bg-[#8A33FD] py-2 px-2 sm:px-5 rounded-lg text-base sm:text-lg font-medium float-right' style={{color:"#FFFFFF"}} onClick={()=>router.push(`/singleproduct/${productId}`)}>View Product</button>
            </div>
        </div>
    </div>
  )
}

export default OrderProduct