"use client"
import React, { useEffect, useRef, useState } from 'react'
import Navbar from '../component/Navbar'
import { useAppContext } from '@/context/AppContext'
import { useParams, useRouter } from 'next/navigation'
import { MdOutlineArrowForwardIos } from 'react-icons/md'
import Link from 'next/link'
import { useFilterContext } from '@/context/FilterContext'
import DressTypes from '../component/DressTypes'
import RatingStar from '../component/RatingStar'
import Companies from '../component/Companies'
import ProductSizes from '../component/ProductSizes'
import Colors from '../component/Colors'
import { IoIosArrowRoundBack } from 'react-icons/io'
import { AiOutlineHeart } from 'react-icons/ai'
import { useUserContext } from '@/context/UserContext'
import { FcLike } from 'react-icons/fc'

const Page = () => {
  const { apiloading } = useAppContext()
  const { products, filterProducts, updateSort, updateFilterValue, uniqueColors, unique_types, uniqueSizes, uniqueCompanies, clearFilter, minimum_price, maximum_price, uniqueCategories, filters } = useFilterContext()
  const [color, setcolor] = useState<any>([])
  const [isOpenFilter, setisOpenFilter] = useState(false)
  const [isOpenSort, setisOpenSort] = useState(false)
  const [filter, setfilter] = useState("")
  const [selectedCategory, setselectedCategory] = useState(uniqueCategories[0])
  const [userSelection,setuserSelection]=useState("")
  const [selectedNew, setselectedNew] = useState(false)
  const [recommended, setrecommended] = useState(false)
  const router = useRouter()
  const routeParams = useParams();
  const { isLoggedIn, updateWishList, userInfo } = useUserContext()
  const handleSingleProduct = (product: any) => {
    router.push(`singleproduct/${product.id}`)
  }

  console.log(filters)
  const intervalRef: any = useRef(null);

  const windowClick = (e: any) => {
    if (e.target !== intervalRef.current && e.target.id !== "sortbtn") {
      setisOpenSort(false)
    }

  }
  window.addEventListener("click", windowClick);

  const selectSort = (value: any) => {
    console.log(value)
    const sortData: any = document.getElementById(value);
    sortData.checked = true;
    updateSort(value)
  }

  const intervalRef2: any = useRef(null);


  const handleProduct = (e: any) => {
    console.log(e.target)
    console.log(intervalRef2.current)
    if (e.target.id === "likebtn" || e.target.id === "likeicon") {
      console.log("Click on like")
    } else {
      console.log("Not click on like")
    }
  }

  useEffect(() => {
    if (uniqueCategories !== undefined || uniqueCategories !== null || uniqueCategories.length !== 0) {
      setselectedCategory(uniqueCategories[0])
    }
  }, [products])

  useEffect(()=>{
    
  })

  // useEffect(() => {
  //   // setrecommended(!selectedNew)
  //   updateFilterValue({target:{ name: "newProduct", value: selectedNew }})
  // }, [selectedNew])

  // useEffect(() => {
  //   // setselectedNew(!recommended)
  //   updateFilterValue({target:{ name: "recommended", value: recommended }})
  // }, [recommended])

  // useEffect(()=>{
  //   updateSort(selectSort)
  // },[selectSort])

  if (apiloading === true || products.length === 0) {
    return <div>Loading...</div>
  }


  console.log(filter)

  console.log(userInfo)

  // Dropdown Menu
  document.querySelectorAll('.dropdown').forEach(function (dropdown: any) {
    dropdown.addEventListener('click', function (this: any) {
      this.setAttribute('tabindex', '1');
      this.classList.toggle('active');
      var dropdownMenu = this.querySelector('.dropdown-menu') as HTMLElement;
      if (dropdownMenu.style.display === 'block') {
        dropdownMenu.style.display = 'none';
      } else {
        dropdownMenu.style.display = 'block';
      }
    });

    dropdown.addEventListener('focusout', function (this: any) {
      this.classList.remove('active');
      (this.querySelector('.dropdown-menu') as HTMLElement).style.display = 'none';
    });

    var dropdownItems: any = dropdown.querySelectorAll('.dropdown-menu li');
    dropdownItems.forEach(function (item: HTMLElement) {
      item.addEventListener('click', function () {
        var dropdownParent = this.closest('.dropdown') as HTMLElement;
        const spanData: any = dropdownParent.querySelector('span')
        spanData.textContent = this.textContent || '';
        // const inputData:any=dropdownParent.querySelector('input')
        // inputData.setAttribute('value', this.getAttribute('id') || '');
      });
    });
  });





  return (
    <>
      <section className='container mx-auto'>

        <div className='grid grid-cols-12'>

          <div className='hidden col-span-3 sm:block'>
            <section className='px-2 md:px-2 lg:px-4 2xl:px-5'>
              <div className=''>
                <div className='mt-8 mb-2 sm:mb-4 lg:mb-12 grid grid-cols-2'>
                  <h3 className='inline font-semibold text-base sm:text-lg lg:text-2xl' style={{ color: "#807D7E" }}>Filter</h3>
                  <div className='text-center'>

                    <img src="filter.png" alt="" className='inline' />
                  </div>

                </div>
                <div className=''>

                  {
                    unique_types.map((curType: any) => {
                      return <DressTypes type={curType} key={curType}></DressTypes>
                    })
                  }


                </div>

              </div>



              <div className=''>
                <div className='mt-4 mb-2 sm:mt-8 sm:mb-4 lg:mb-5'>
                  <h3 className='inline font-semibold text-base sm:text-lg lg:text-2xl' style={{ color: "#807D7E" }}>Price</h3>
                </div>
                <hr className='mb-4 decoration-[#BEBCBD] md:mb-6 lg:mb-8' />
                <div>
                  <input type="range" name="price" min={minimum_price} max={maximum_price} value={filters.price} onChange={updateFilterValue} />
                  <div className='grid grid-cols-2 gap-3 mt-4 md:mt-6'>
                    <div>
                      <button className='rounded-lg text-[12px] border border-[#BEBCBD] px-0.5 py-1 md:px-1 md:py-2 w-full md:text-lg lg:text-xl lg:px-5' style={{ color: "#3C4242" }}><span>₹{minimum_price}</span></button>
                    </div>
                    <div>
                      <button className='rounded-lg text-[12px] border border-[#BEBCBD] px-0.5 py-1 md:px-1 md:py-2 w-full md:text-lg lg:text-xl lg:px-5' style={{ color: "#3C4242" }}><span>₹{maximum_price}</span></button>
                    </div>

                  </div>
                </div>
              </div>


              <div className=''>
                <div className='mt-4 mb-2 sm:mt-8 sm:mb-4 lg:mb-5'>
                  <h3 className='inline font-semibold text-base sm:text-lg lg:text-2xl' style={{ color: "#807D7E" }}>Sizes</h3>
                </div>
                <hr className='mb-4 decoration-[#BEBCBD] md:mb-6 lg:mb-8' />
                <div className=''>
                  {
                    uniqueSizes.map((curSize: any) => {
                      return (
                        <ProductSizes curSize={curSize} updateFilterValue={updateFilterValue}></ProductSizes>
                      )
                    })
                  }
                </div>
              </div>


              <div className=''>
                <div className='mt-4 mb-2 sm:mt-8 sm:mb-4 lg:mb-5'>
                  <h3 className='inline font-semibold text-base sm:text-lg lg:text-2xl' style={{ color: "#807D7E" }}>Colors</h3>
                </div>
                <hr className='mb-4 decoration-[#BEBCBD] md:mb-6 lg:mb-8' />
                <div className='grid grid-cols-4 px-1 md:px-2 lg:px-5'>
                  {
                    uniqueColors.map((curColor: any) => {
                      return (
                        <Colors curColor={curColor} updateFilterValue={updateFilterValue}></Colors>)
                    })
                  }
                </div>
              </div>






              <div className=''>
                <div className='mt-4 mb-2 sm:mt-8 sm:mb-4 grid grid-cols-2 lg:mb-5'>
                  <h3 className='inline font-semibold text-base sm:text-lg lg:text-2xl' style={{ color: "#807D7E" }}>Company</h3>
                  <div className='text-center'>

                    <img src="filter.png" alt="" className='inline' />
                  </div>

                </div>
                <div className=''>

                  {
                    uniqueCompanies.map((curCompany: any) => {
                      return <Companies company={curCompany} key={curCompany}></Companies>
                    })
                  }


                </div>

              </div>


              <div>
                <button onClick={clearFilter} className='py-2 px-6 sm:px-6 text-xs my-6 bg-[#8A33FD] rounded-lg w-full sm:text-sm sm:py-3 sm:my-4 sm:px-6 md:text-base md:px-8 lg:w-auto lg:px-12 lg:text-xl  lg:my-11 lg:text-lg' style={{ color: "#fff" }}>Clear Filter</button>
              </div>

            </section>
          </div>

          <div className='col-span-12 sm:col-span-9'>
            <div className='grid grid-cols-1 mt-8 mb-4 sm:mb-8 sm:grid-cols-2  pr-4 2xl:pr-14'>
              <div className='hidden sm:block'>
                <div className="">

                  <div className="dropdown">
                    <div className="select">
                      <span>Sort By</span>
                      <i className="fa fa-chevron-left"></i>
                    </div>
                    <ul className="dropdown-menu">
                      <li onClick={() => selectSort("lth")} id="male">Price -- Low to High</li>
                      <li onClick={() => selectSort("htl")} id="female">Price -- High to Low</li>
                      <li onClick={() => selectSort("atz")} id="male">From -- A to Z</li>
                      <li onClick={() => selectSort("zta")} id="female">From -- Z to A</li>
                    </ul>
                  </div>

                </div>
                {/* {
                  uniqueCategories.map((curCategory: any) => {
                    if (curCategory === selectedCategory) {
                      return <span key={curCategory} className='inline mx-0 sm:mx-4 text-base md:text-lg lg:text-xl' style={{ color: "#8A33FD" }} onClick={() => setselectedCategory(curCategory)}>{curCategory.charAt(0).toUpperCase() + curCategory.slice(1)}</span>
                    } else {
                      return <span key={curCategory} className='inline mx-0 sm:mx-4 text-base md:text-lg lg:text-xl' onClick={() => setselectedCategory(curCategory)}>{curCategory.charAt(0).toUpperCase() + curCategory.slice(1)}</span>

                    }

                  })
                } */}

                {/* <span className='mx-4' onClick={(e:any)=>selectedCategory("women's category")}>Women's Clothing</span> */}
              </div>
              <div className='text-left sm:text-right'>
                <span className='inline mr-2 text-base md:text-lg lg:text-xl hover:cursor-pointer' style={{ color: userSelection==="new" ? "#8A33FD" : "#3F4646" }} onClick={() => userSelection==="new"?setuserSelection(""):setuserSelection("new")}>New</span>
                <span className='inline text-base md:text-lg lg:text-xl hover:cursor-pointer' style={{ color: userSelection==="recommended" ? "#8A33FD" : "#3F4646" }} onClick={() => userSelection==="recommended"?setuserSelection(""):setuserSelection("recommended")}>Recommended</span>
              </div>

              <div className='grid grid-cols-2 block sm:hidden'>
                <div>
                  <button onClick={() => setisOpenFilter(true)}>Filter</button>
                </div>
                <div>
                  <button onClick={() => setisOpenSort(true)} id='sortbtn'>Sort</button>
                </div>
              </div>


              <div className='fixed top-0 right-0 bg-[#fff] w-full h-full duration-500 z-20 sm:hidden  overflow-hidden' style={{ display: isOpenFilter ? "block" : "none" }} >

                <div>

                  <div className='grid grid-cols-12 py-2.5 px-1.5'>
                    <div className='col-span-2'>
                      <IoIosArrowRoundBack size={28} className='ml-1' onClick={() => setisOpenFilter(false)}></IoIosArrowRoundBack>

                    </div>
                    <div className='col-span-5'>
                      <span className='text-lg'>Filters</span>
                    </div>
                    <div className='col-span-5 text-right'>
                      <span onClick={clearFilter} className='text-lg mr-2.5'>Clear Filter</span>
                    </div>
                  </div>

                  <div className='grid grid-cols-12'>

                    <div className='col-span-4 px-2.5'>

                      <div className=''>
                        <div className='mt-8 mb-2 sm:mb-4 lg:mb-12'>
                          <h3 className='inline font-semibold text-base sm:text-lg lg:text-2xl' style={{ color: "#807D7E" }} onClick={() => setfilter("dresstypes")}>Dress</h3>

                        </div>


                      </div>



                      <div className=''>
                        <div className='mt-4 mb-2 sm:mt-8 sm:mb-4 lg:mb-5'>
                          <h3 className='inline font-semibold text-base sm:text-lg lg:text-2xl' style={{ color: "#807D7E" }} onClick={() => setfilter("price")}>Price</h3>
                        </div>
                        <hr className='mb-4 decoration-[#BEBCBD] md:mb-6 lg:mb-8' />

                      </div>


                      <div className=''>
                        <div className='mt-4 mb-2 sm:mt-8 sm:mb-4 lg:mb-5'>
                          <h3 className='inline font-semibold text-base sm:text-lg lg:text-2xl' style={{ color: "#807D7E" }} onClick={() => setfilter("sizes")}>Sizes</h3>
                        </div>
                        <hr className='mb-4 decoration-[#BEBCBD] md:mb-6 lg:mb-8' />

                      </div>


                      <div className=''>
                        <div className='mt-4 mb-2 sm:mt-8 sm:mb-4 lg:mb-5'>
                          <h3 className='inline font-semibold text-base sm:text-lg lg:text-2xl' style={{ color: "#807D7E" }} onClick={() => setfilter("colors")}>Colors</h3>
                        </div>
                        <hr className='mb-4 decoration-[#BEBCBD] md:mb-6 lg:mb-8' />

                      </div>






                      <div className=''>
                        <div className='mt-4 mb-2 sm:mt-8 sm:mb-4 lg:mb-5'>
                          <h3 className='inline font-semibold text-base sm:text-lg lg:text-2xl' style={{ color: "#807D7E" }} onClick={() => setfilter("company")}>Company</h3>

                        </div>


                      </div>


                    </div>

                    <div className='col-span-8'>

                      <div className='mt-8'>

                        <div className='' style={{ display: filter === "dresstypes" ? "block" : "none" }}>

                          {
                            unique_types.map((curType: any) => {
                              return <DressTypes type={curType} key={curType}></DressTypes>
                            })
                          }


                        </div>

                        <div className='' style={{ display: filter === "price" ? "block" : "none" }}>
                          <input type="range" name="price" min={minimum_price} max={maximum_price} value={filters.price} onChange={updateFilterValue} />
                          <div className='grid grid-cols-2 gap-3 mt-4 md:mt-6'>
                            <div>
                              <button className='rounded-lg text-[12px] border border-[#BEBCBD] px-0.5 py-1 md:px-1 md:py-2 w-full md:text-lg lg:text-xl lg:px-5' style={{ color: "#3C4242" }}><span>${minimum_price}</span></button>
                            </div>
                            <div>
                              <button className='rounded-lg text-[12px] border border-[#BEBCBD] px-0.5 py-1 md:px-1 md:py-2 w-full md:text-lg lg:text-xl lg:px-5' style={{ color: "#3C4242" }}><span>${maximum_price}</span></button>
                            </div>

                          </div>
                        </div>

                        <div className='grid grid-cols-4 px-1 md:px-2 lg:px-5 hidden' style={{ display: filter === "sizes" ? "block" : "none" }} >
                          {
                            uniqueSizes.map((curSize: any) => {
                              return (
                                <ProductSizes curSize={curSize} updateFilterValue={updateFilterValue}></ProductSizes>
                              )
                            })
                          }
                        </div>

                        <div className='px-1 md:px-2 lg:px-5 hidden' style={{ display: filter === "colors" ? "block" : "none" }}>
                          {
                            uniqueColors.map((curColor: any) => {
                              return (
                                <Colors curColor={curColor} updateFilterValue={updateFilterValue}></Colors>
                              )
                            })
                          }
                        </div>

                        <div style={{ display: filter === "company" ? "block" : "none" }}>

                          {
                            uniqueCompanies.map((curCompany: any) => {
                              return <Companies company={curCompany} key={curCompany}></Companies>
                            })
                          }


                        </div>

                      </div>

                    </div>



                  </div>
                </div>

              </div>


              <div ref={intervalRef} className='fixed right-0 w-full h-[280px] bg-[#fff] duration-700	z-20' style={{ transform: isOpenSort === true ? `translate(0px, 0px)` : `translate(0px, 560px)`, bottom: isOpenSort === true ? `0` : `-100%` }}>
                <button onClick={() => setisOpenSort(false)}>Close</button>
                <p className='font-extrabold text-xl my-3 ml-1.5' style={{ color: "#9a9a9a" }} >SORT BY</p>
                <hr className='border border-[#BEBCBD] my-2' />
                <div className='px-2'>

                  <div className='my-3.5'>
                    <span className='text-xl font-semibold' onClick={() => selectSort("lth")}>Price -- Low to High</span>
                    <input type="radio" name="sort" id="lth" className='float-right' value="Price -- Low to High" />
                  </div>
                  <div className='my-3.5'>
                    <span className='text-xl font-semibold' onClick={() => selectSort("htl")}>Price -- High to Low</span>
                    <input type="radio" name="sort" id="htl" className='float-right' value="Price -- High to Low" />
                  </div>
                  <div className='my-3.5'>
                    <span className='text-xl font-semibold' onClick={() => selectSort("atz")}>From -- A to Z</span>
                    <input type="radio" name="sort" id="atz" className='float-right' value="From -- A to Z" /><br />
                  </div>
                  <div className='my-3.5'>
                    <span className='text-xl font-semibold' onClick={() => selectSort("zta")}>From -- Z to A</span>
                    <input type="radio" name="sort" id="zta" className='float-right' value="From -- Z to A" />
                  </div>
                </div>



              </div>


            </div>
            <div className='grid grid-cols-2 pb-8 sm:gap-2 sm:grid-cols-3 sm:px-2 lg:px-0 lg:gap-6 2xl:gap-1'>
              {
                filterProducts && filterProducts.length && filterProducts.map((product: any) => {
                  return (
                    <Link href={`/singleproduct/${product.id}`} key={product.id}>
                      <div className='mx-auto px-2 sm:mx-0 my-2 md:my-4 2xl:my-8'>
                        {
                          isLoggedIn ? <div className='absolute pt-3 pl-2'>
                            <div className='absolute p-2.5 rounded-full bg-[#fff]' id='likebtn' ref={intervalRef2}>
                              {isLoggedIn ? userInfo.wishlist.includes(product.id) ? <FcLike onClick={() => updateWishList(product.id)} id='likeicon' /> : <AiOutlineHeart id='likeicon' onClick={() => updateWishList(product.id)}></AiOutlineHeart> : null}
                            </div>
                          </div> : null
                        }

                        <img src={product.image} className='mx-auto w-full h-[235px] md:h-[277px] lg:h-[370px] rounded-lg' />
                        <div className='mt-4'>
                          <div className=''>
                            <p style={{ color: "#3C4242" }} className='text-[12px] font-medium sm:text-xs lg:text-sm  2xl:font-semibold 2xl:text-base'>{product.name}</p>
                            {/* <p>{product.company}</p> */}
                            {
                              product.comapny !== "" && product.company.length !== 0 ? <p style={{ color: "#807D7E" }} className='text-[12px] font-normal sm:text-[10px] lg:text-xs  2xl:font-medium 2xl:text-sm'>{product.company}</p> : null
                            }


                            <p style={{ color: "#807D7E" }} className='text-[12px] font-normal hidden sm:block sm:text-[10px] lg:text-xs  2xl:font-medium 2xl:text-sm'>{product.description.length > 50 ? `${product.description.substring(0, 50)}...` : product.description}</p>


                          </div>
                          <div className='sm:py-1 sm:mx-auto lg:py-2'>
                            {
                              product.discount_rate !== 0 ? <>
                                <span className='text-[13px] mx-1 font-normal sm:text-[16px] lg:text-[16px]  2xl:font-medium 2xl:text-[16px]'>₹{product.discount_price}</span>
                                <span style={{ color: "#807D7E" }} className='text-[10px] mx-1 font-light sm:text-[15px] lg:text-[15px]  2xl:font-medium 2xl:text-[15px]'><s>₹{product.actual_price}</s></span>
                                <span style={{ color: "#807D7E" }} className='text-[9px] mx-1 font-light sm:text-[13px] lg:text-[13px]  2xl:font-medium 2xl:text-[13px]'>{product.discount_rate}% off</span>
                              </> : <p className='text-[13px] mx-1 font-normal sm:text-[16px] lg:text-[16px]  2xl:font-medium 2xl:text-[16px]' style={{ color: "#3C4242" }}>₹{product.actual_price}</p>
                            }
                          </div>

                          <div className='block sm:hidden'>

                            <RatingStar stars={product.stars} mar={0.25} size={12}></RatingStar>


                            <div className='inline text-sm lg:text-base'>
                              <span style={{ color: "#807D7E" }} className='text-[12px]'>({product.reviews})</span>
                            </div>

                          </div>

                        </div>

                      </div>
                    </Link>
                  )
                })
              }
            </div>
          </div>
        </div>
      </section>

    </>
  )
}

export default Page