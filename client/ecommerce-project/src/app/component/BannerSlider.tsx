"use client"
import { useRouter } from 'next/navigation'
import React, { useEffect } from 'react'
import Slider from "react-slick";

// import 'flowbite';
// import { initFlowbite } from 'flowbite'


const BannerSlider = () => {
  const router=useRouter();
  const settings = {
    // dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
      autoplaySpeed: 2000
  };

//   useEffect(()=>{
//     initFlowbite();
//   })
//   return(
//     <div>
      

// <div id="default-carousel" className="relative w-full" data-carousel="slide">
//     {/* <!-- Carousel wrapper --> */}
//     <div className="relative h-56 overflow-hidden rounded-lg md:h-96">
//          {/* <!-- Item 1 --> */}
//         <div className="hidden duration-700 ease-in-out" data-carousel-item>
//             <img src="shop-hero-1-product-slide-1.png" className="absolute block w-full -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" alt="..." />
//         </div>
//         {/* <!-- Item 2 --> */}
//         <div className="hidden duration-700 ease-in-out" data-carousel-item>
//             <img src="shop-hero-1-product-slide-1.png" className="absolute block w-full -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" alt="..." />
//         </div>
//         {/* <!-- Item 3 --> */}
//         <div className="hidden duration-700 ease-in-out" data-carousel-item>
//             <img src="shop-hero-1-product-slide-1.png" className="absolute block w-full -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" alt="..." />
//         </div>
//         {/* <!-- Item 4 --> */}
//         <div className="hidden duration-700 ease-in-out" data-carousel-item>
//             <img src="shop-hero-1-product-slide-1.png" className="absolute block w-full -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" alt="..." />
//         </div>
//         {/* <!-- Item 5 --> */}
//         <div className="hidden duration-700 ease-in-out" data-carousel-item>
//             <img src="shop-hero-1-product-slide-1.png" className="absolute block w-full -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" alt="..." />
//         </div>
//     </div>
//     {/* <!-- Slider indicators --> */}
//     <div className="absolute z-30 flex -translate-x-1/2 bottom-5 left-1/2 space-x-3 rtl:space-x-reverse">
//         <button type="button" className="w-3 h-3 rounded-full" aria-current="true" aria-label="Slide 1" data-carousel-slide-to="0"></button>
//         <button type="button" className="w-3 h-3 rounded-full" aria-current="false" aria-label="Slide 2" data-carousel-slide-to="1"></button>
//         <button type="button" className="w-3 h-3 rounded-full" aria-current="false" aria-label="Slide 3" data-carousel-slide-to="2"></button>
//         <button type="button" className="w-3 h-3 rounded-full" aria-current="false" aria-label="Slide 4" data-carousel-slide-to="3"></button>
//         <button type="button" className="w-3 h-3 rounded-full" aria-current="false" aria-label="Slide 5" data-carousel-slide-to="4"></button>
//     </div>
//     {/* <!-- Slider controls --> */}
//     <button type="button" className="absolute top-0 start-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none" data-carousel-prev>
//         <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 dark:bg-gray-800/30 group-hover:bg-white/50 dark:group-hover:bg-gray-800/60 group-focus:ring-4 group-focus:ring-white dark:group-focus:ring-gray-800/70 group-focus:outline-none">
//             <svg className="w-4 h-4 text-white dark:text-gray-800 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
//                 <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 1 1 5l4 4"/>
//             </svg>
//             <span className="sr-only">Previous</span>
//         </span>
//     </button>
//     <button type="button" className="absolute top-0 end-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none" data-carousel-next>
//         <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 dark:bg-gray-800/30 group-hover:bg-white/50 dark:group-hover:bg-gray-800/60 group-focus:ring-4 group-focus:ring-white dark:group-focus:ring-gray-800/70 group-focus:outline-none">
//             <svg className="w-4 h-4 text-white dark:text-gray-800 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
//                 <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 9 4-4-4-4"/>
//             </svg>
//             <span className="sr-only">Next</span>
//         </span>
//     </button>
// </div>

//     </div>
//   )

return(
    <div>
    <Slider {...settings} className=''>
      <div>
      {/* https://m.media-amazon.com/images/G/31/img21/MA2023/BOTW23/DEC27/BOTW_MFA_27_3000x800._SX3000_QL85_FMpng_.png */}
     <img src="https://m.media-amazon.com/images/G/31/img21/MA2023/AFrevamp_winterflip/Menhero/JJUnder999_3000x800._SX3000_QL85_FMpng_.png" alt="" />
      </div>
      <div>
        <img src="https://assets.myntassets.com/f_webp,w_980,c_limit,fl_progressive,dpr_2.0/assets/images/2022/7/28/6107d28b-2bcb-44e6-9743-655b54550b8f1659020199598-Workwear_Desk--1-.jpg" alt="" />
      </div>
      <div>
        {/* <h3>3</h3> */}
        <img src="https://m.media-amazon.com/images/G/31/img21/MA2023/AFrevamp_winterflip/Menhero/revLacostePC._SX3000_QL85_FMpng_.png" alt="" />
      </div>
      <div>
            <img src="https://assets.myntassets.com/f_webp,w_980,c_limit,fl_progressive,dpr_2.0/assets/images/2022/7/25/9be788ff-39a4-4214-99d0-fc97505aae5a1658752545685-USPA_Desk_Banner.jpg" alt="" />
      </div>
      <div>
            <img src="https://assets.myntassets.com/f_webp,w_980,c_limit,fl_progressive,dpr_2.0/assets/images/2022/5/31/4031994d-9092-4aa7-aea1-f52f2ae5194f1654006594976-Activewear_DK.jpg" alt="" />
      </div>
      <div>
        <img src="https://assets.myntassets.com/f_webp,w_980,c_limit,fl_progressive,dpr_2.0/assets/images/2022/7/25/b656a7f4-4688-4997-bb7c-54b78793981e1658752386588-Western-Wear_Desk.jpg" alt="" />
      </div>
    </Slider>
  </div>
)
//   return (
//     <div>
//         <div
//   id="carouselExampleIndicators"
//   classNameName="relative"
//   data-te-carousel-init
//   data-te-carousel-slide>
//     <div classNameName='absolute top-[25%] lg:top-[22%] xl-[25%] left-0 z-[2] mx-[15%] mb-4 list-none justify-center p-0'>
//     <h1 classNameName='text-base lg:text-2xl font-medium' style={{color:"#fff"}}>T-shirt / Tops</h1>
//     <h1 classNameName='text-2xl font-bold mt-9 lg:text-7xl lg:font-extrabold' style={{color:"#fff"}}>Summer <br></br>
// Value Pack</h1>
//     <h1 classNameName='mt-6 font-medium lg:mt-9 lg:font-normal' style={{color:"#fff"}}>cool / colorful / comfy</h1>
//     <button classNameName='mt-6 py-2 px-4 text-base bg-[#fff] decoration-white rounded-md lg:text-2xl lg:px-16 lg:py-4 lg:mt-9' onClick={()=>router.push("/products")}>Shop Now</button>
//     </div>
  {/* <!--Carousel indicators--> */}
//   <div
//     classNameName="absolute bottom-0 left-0 right-0 z-[2] mx-[15%] mb-4 flex list-none justify-center p-0"
//     data-te-carousel-indicators>
      
//     <button
//       type="button"
//       data-te-target="#carouselExampleIndicators"
//       data-te-slide-to="0"
//       data-te-carousel-active
//       classNameName="mx-[3px] box-content h-[3px] w-[30px] flex-initial cursor-pointer border-0 border-y-[10px] border-solid border-transparent bg-white bg-clip-padding p-0 -indent-[999px] opacity-50 transition-opacity duration-[600ms] ease-[cubic-bezier(0.25,0.1,0.25,1.0)] motion-reduce:transition-none"
//       aria-current="true"
//       aria-label="Slide 1"></button>
      
//     <button
//       type="button"
//       data-te-target="#carouselExampleIndicators"
//       data-te-slide-to="1"
//       classNameName="mx-[3px] box-content h-[3px] w-[30px] flex-initial cursor-pointer border-0 border-y-[10px] border-solid border-transparent bg-white bg-clip-padding p-0 -indent-[999px] opacity-50 transition-opacity duration-[600ms] ease-[cubic-bezier(0.25,0.1,0.25,1.0)] motion-reduce:transition-none"
//       aria-label="Slide 2"></button>
//     <button
//       type="button"
//       data-te-target="#carouselExampleIndicators"
//       data-te-slide-to="2"
//       classNameName="mx-[3px] box-content h-[3px] w-[30px] flex-initial cursor-pointer border-0 border-y-[10px] border-solid border-transparent bg-white bg-clip-padding p-0 -indent-[999px] opacity-50 transition-opacity duration-[600ms] ease-[cubic-bezier(0.25,0.1,0.25,1.0)] motion-reduce:transition-none"
//       aria-label="Slide 3"></button>
//   </div>

  {/* <!--Carousel items--> */}
//   <div
//     classNameName="relative w-full overflow-hidden after:clear-both after:block after:content-['']">
    {/* <!--First item--> */}
//     <div
//       classNameName="relative float-left -mr-[100%] w-full transition-transform duration-[600ms] ease-in-out motion-reduce:transition-none h-[400px] lg:h-full"
//       data-te-carousel-item
//       data-te-carousel-active>
//       <img
//         src="shop-hero-1-product-slide-1.png"
//         classNameName="block w-full h-full object-cover"
//         alt="Wild Landscape" />
//     </div>
    {/* <!--Second item--> */}
//     <div
//       classNameName="relative float-left -mr-[100%] hidden w-full transition-transform duration-[600ms] ease-in-out motion-reduce:transition-none"
//       data-te-carousel-item>
//       <img
//         src="https://mdbcdn.b-cdn.net/img/new/slides/042.webp"
//         classNameName="block w-full h-full object-cover"
//         alt="Camera" />
//     </div>
    {/* <!--Third item--> */}
//     <div
//       classNameName="relative float-left -mr-[100%] hidden w-full transition-transform duration-[600ms] ease-in-out motion-reduce:transition-none"
//       data-te-carousel-item>
//       <img
//         src="https://mdbcdn.b-cdn.net/img/new/slides/043.webp"
//         classNameName="block w-full"
//         alt="Exotic Fruits" />
//     </div>
//   </div>

  {/* <!--Carousel controls - prev item--> */}
//   <button
//     classNameName="absolute bottom-0 left-0 top-0 z-[1] flex w-[15%] items-center justify-center border-0 bg-none p-0 text-center text-white opacity-50 transition-opacity duration-150 ease-[cubic-bezier(0.25,0.1,0.25,1.0)] hover:text-white hover:no-underline hover:opacity-90 hover:outline-none focus:text-white focus:no-underline focus:opacity-90 focus:outline-none motion-reduce:transition-none"
//     type="button"
//     data-te-target="#carouselExampleIndicators"
//     data-te-slide="prev">
//     <span classNameName="inline-block h-8 w-8">
//       <svg
//         xmlns="http://www.w3.org/2000/svg"
//         fill="none"
//         viewBox="0 0 24 24"
//         strokeWidth="1.5"
//         stroke="currentColor"
//         classNameName="h-6 w-6">
//         <path
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           d="M15.75 19.5L8.25 12l7.5-7.5" />
//       </svg>
//     </span>
//     <span
//       classNameName="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">Previous</span>
//   </button>
  {/* <!--Carousel controls - next item--> */}
//   <button
//     classNameName="absolute bottom-0 right-0 top-0 z-[1] flex w-[15%] items-center justify-center border-0 bg-none p-0 text-center text-white opacity-50 transition-opacity duration-150 ease-[cubic-bezier(0.25,0.1,0.25,1.0)] hover:text-white hover:no-underline hover:opacity-90 hover:outline-none focus:text-white focus:no-underline focus:opacity-90 focus:outline-none motion-reduce:transition-none"
//     type="button"
//     data-te-target="#carouselExampleIndicators"
//     data-te-slide="next">
//     <span classNameName="inline-block h-8 w-8">
//       <svg
//         xmlns="http://www.w3.org/2000/svg"
//         fill="none"
//         viewBox="0 0 24 24"
//         strokeWidth="1.5"
//         stroke="currentColor"
//         classNameName="h-6 w-6">
//         <path
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           d="M8.25 4.5l7.5 7.5-7.5 7.5" />
//       </svg>
//     </span>
//     <span
//       classNameName="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">Next</span>
//   </button>
// </div>
//     </div>
//   )
}

export default BannerSlider