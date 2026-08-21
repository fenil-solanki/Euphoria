import React from 'react'

const FilterReducer = (state:any,action:any) => {
  switch(action.type){
   
    case "SET_FILTER_PRODUCTS":
        console.log(action.payload)
        return{
            ...state,
            products:[...action.payload],
            filterProducts:[...action.payload]
        }

    case "GET_UNIQUE_COLORS":
        let data=action.payload.map((curElem:any)=>{
            return curElem.color
        })

        let arr:any=[]
        const arr3:any=[]

        const data2=data.map((curElem:any)=>{
            for (let index = 0; index < curElem.length; index++) {
                arr.push(curElem[index])
            }
            return curElem
        })

        
        arr.filter((curColor:any)=>{
            if(arr3.includes(curColor)!=true){
                arr3.push(curColor)
            }
        })



        return{
            ...state,
            uniqueColors:arr3
        }


    case "GET_UNIQUE_TYPES":
        const all_types=action.payload.map((curElem:any)=>{
            return curElem.type
        })


        let unique_types:any=[]

        all_types.filter((curtype:any)=>{
            unique_types.includes(curtype)!==true?unique_types.push(curtype):null
        })


        return{
            ...state,
            unique_types:unique_types
        }


    case "GET_UNIQUE_COMPANIES":
        const all_companies=action.payload.map((curElem:any)=>{
            return curElem.company
        })


        let unique_companies:any=[]

        all_companies.filter((company:any)=>{
            unique_companies.includes(company)!==true && company!==""?unique_companies.push(company):null
        })

        return{
            ...state,
            uniqueCompanies:unique_companies
        }

    case "GET_UNIQUE_SIZES":
        let sizeData=action.payload.map((curElem:any)=>{
            return curElem.sizes
        })

        let sizeArray:any=[]
        const unique_sizes:any=[]

        const sizeData2=sizeData.map((curElem:any)=>{
            for (let index = 0; index < curElem.length; index++) {
                sizeArray.push(curElem[index])
            }
            return curElem
        })

        
        sizeArray.filter((curColor:any)=>{
            if(unique_sizes.includes(curColor)!=true){
                unique_sizes.push(curColor)
            }
        })


        return{
            ...state,
            uniqueSizes:unique_sizes
        }

    case "GET_MIN_MAX_PRICE":
        let min:any=0
        let max:any=0
        
        action.payload.map((curElem:any)=>{
            if(curElem.discount_price!==0){
               if(curElem.discount_price<min){
                min=curElem.discount_price
               }
               if(curElem.discount_price>max){
                max=curElem.discount_price
               }
               
            }else{
                if(curElem.actual_price<min){
                    min=curElem.actual_price
                   }
                   if(curElem.actual_price>max){
                    max=curElem.actual_price
                   }
            }
        })


        return{
            ...state,
            minimum_price:min,
            maximum_price:max,
            filters:{
                ...state.filters,
                price:max
            }
        }

        case "GET_UNIQUE_CATEGORIES":
            const all_categories=action.payload.map((curElem:any)=>{
                return curElem.category
            })
    
    
            let  unique_categories:any=[]
    
            all_categories.filter((category:any)=>{
                unique_categories.includes(category)!==true?unique_categories.push(category):null
            })
    

            return{
                ...state,
                uniqueCategories:unique_categories
            }

    case "UPDTAE_SORT_VALUE":
        return{
            ...state,
            sort:action.payload.value
        }


    case "UPDTAE_FILTER":
        const name=action.payload.name
        const value=action.payload.value

        console.log(action.payload.dataArray)
        if(name==="price" || name==="text" || name==="newProduct" || name==="recommended"){
            return{
                ...state,
                filters:{
                   ...state.filters,
                   [name]:value
                },
            }
        }
        return{
            ...state,
            filters:{
               ...state.filters,
               [name]:action.payload.dataArray
            },
        }

    case "FILTER_PRODUCTS":
        let all_products=[...state.products]
        const {color,type,company,sizes,price,text,newProduct,recommended}=state.filters

        if(text){
            const smalltext=text.toLowerCase();
            all_products=all_products.filter((curElem)=>{
                if((curElem.name.toLowerCase().includes(smalltext) ||  curElem.company.toLowerCase().includes(smalltext)) || (curElem.type.toLowerCase().includes(smalltext) ||  curElem.style.toLowerCase().includes(smalltext))){
                    return curElem
                }
            })
        }

        

        if(color){
            if(color.length===0){
                all_products.map((curElem)=>{
                    return curElem
            })}else{
                all_products=all_products.filter((curElem:any)=>{
                    for (let i = 0; i < curElem.color.length; i++) {
                        if (color.includes(curElem.color[i])) {
                            return curElem
                        }
                        }
                })
            }
        
        }


        if(type){

            if(type.length===0){
                all_products.map((curElem)=>{
                    return curElem
                })
            }else{
                all_products=all_products.filter((curElem:any)=>{
                        console.log(type.includes(curElem.type))
                        if(type.includes(curElem.type)){
                            return curElem
                        }
                    })
            }

            
        }



        if(company){

            if(company.length===0){
                all_products.map((curElem)=>{
                    return curElem
                })
            }else{
                all_products=all_products.filter((curElem:any)=>{
                        if(company.includes(curElem.company)){
                            return curElem
                        }
                    })
            }

        }



        if(sizes){
            if(sizes.length===0){
                all_products.map((curElem)=>{
                    return curElem
                })}else{
                    all_products=all_products.filter((curElem:any)=>{
                        for (let i = 0; i < curElem.sizes.length; i++) {
                            if (sizes.includes(curElem.sizes[i])) {
                                return curElem
                            }
                          }
                    })
                }

        }



        if(price){
            all_products=all_products.filter((curElem:any)=>{
                if(curElem.discount_price!==0){
                    if(curElem.discount_price<=price){
                        return curElem
                    }
                }else{
                    if(curElem.actual_price<=price){
                        return curElem
                    }
                }
            })
        }

        if(newProduct){
            all_products=all_products.filter((curElem:any)=>{
                console.log(curElem.new)
                if(curElem.new===true){
                        return curElem
                }
            })
        }

        if(recommended){
            all_products=all_products.filter((curElem:any)=>{
                // if(curElem.new===true){
                        return curElem
                // }
            })
        }

        return{
            ...state,
            filterProducts:all_products
        }

        case "SORT_PRODUCTS":
            let unsorted_products=[...state.filterProducts]
            let sorted_products;
            if(state.sort==="atz"){
                sorted_products=unsorted_products.sort((a, b) => a.name.localeCompare(b.name));
            }else if(state.sort==="zta"){
                sorted_products=unsorted_products.sort((a, b) => b.name.localeCompare(a.name));
            }else if(state.sort==="lth"){
                const sorting_products=(a:any,b:any)=>{
                    const bprice:any=b.discount_price===0?b.actual_price:b.discount_price
                    const aprice:any=a.discount_price===0?a.actual_price:a.discount_price
                    return aprice-bprice
                }
                sorted_products=unsorted_products.sort(sorting_products);
            }else if(state.sort==="htl"){
                const sorting_products=(a:any,b:any)=>{
                    const bprice:any=b.discount_price===0?b.actual_price:b.discount_price
                    const aprice:any=a.discount_price===0?a.actual_price:a.discount_price
                    return bprice-aprice
                }
                sorted_products=unsorted_products.sort(sorting_products);
            }
            return{
                ...state,
                filterProducts:sorted_products
            }

        case "ClEAR_FILTER":
            const all_filter_products=[...state.products];
            return{
                ...state,
                filters:{
                    ...state.filters,
                    color:[],
                    type:[],
                    company:[],
                    sizes:[],
                    price:state.maximum_price,
                    text:''
                }
            }

    default:
        return state
  }
}

export default FilterReducer