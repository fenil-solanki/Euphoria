'use client'
import { createContext, useContext, useEffect ,useReducer} from "react";
import reducer from "../reducer/FilterReducer"
import axios from "axios";
import { useAppContext } from "./AppContext";

const initialState:any={
    products:[],
    filterProducts:[],
    uniqueColors:[],
    unique_types:[],
    uniqueCompanies:[],
    uniqueSizes:[],
    uniqueCategories:[],
    filters:{
        color:[],
        type:[],
        company:[],
        sizes:[],
        price:0,
        text:'',
        newProduct:false,
        recommended:false
    },
    sort:'',
    minimum_price:0,
    maximum_price:0
}
const FilterContext=createContext(initialState)


const FilterProvider=({children}:any)=>{
    const [state, dispatch]:any = useReducer(reducer, initialState)
    const {products}=useAppContext()


    const updateFilterValue=(e:any)=>{
       
        var dataArray:any=[];
        console.log(e)
    
        const name=e.target.name;
        const value=e.target.value;

        console.log("e.target.atrributes : ",e.target.name)
        console.log("e.target.atrributes : ",e.target.value)


        if(name!=="text" && name!=="newProduct" && name!=="recommended"){
            var inputs:any=document.querySelectorAll(`[name=${name}]`);

            for (var i = 0; i < inputs.length; i++) {   
                // console.log(inputs[i].checked)
                // console.log(inputs[i].value)
                if(inputs[i].checked===true){
                    dataArray.push(inputs[i].value)
                }
            }   
    
            console.log("Data Array : ",dataArray)
        }



        console.log(value)

        dispatch({type:"UPDTAE_FILTER",payload:{name,value,dataArray}})
    }

    const updateSort=(value:String)=>{
        // const value:String=e.target.value
        console.log("Sort value : ",value)
        dispatch({type:"UPDTAE_SORT_VALUE",payload:{value}})
    }

    const clearFilter=()=>{
        const typeData:any=document.querySelectorAll("[name='type']");
        const sizeData:any=document.querySelectorAll("[name='sizes']");
        const companyData:any=document.querySelectorAll("[name='company']");
        const priceData:any=document.querySelectorAll("[name='price']");
        const textData:any=document.getElementById("text");
        textData.value="";
        
        for (var i = 0; i < typeData.length; i++) {   
            if(typeData[i].checked===true){
               typeData[i].checked=false
            }
        }
        
        for (var i = 0; i < sizeData.length; i++) {   
            if(sizeData[i].checked===true){
               sizeData[i].checked=false
            }
        }

        for (var i = 0; i < companyData.length; i++) {   
            if(companyData[i].checked===true){
               companyData[i].checked=false
            }
        }

       

        priceData.value=state.maximum_price

        

        dispatch({type:"ClEAR_FILTER"})
    }

    useEffect(()=>{
        dispatch({type:"SET_FILTER_PRODUCTS",payload:products})
        dispatch({type:"GET_UNIQUE_COLORS",payload:products})
        dispatch({type:"GET_UNIQUE_TYPES",payload:products})
        dispatch({type:"GET_UNIQUE_COMPANIES",payload:products})
        dispatch({type:"GET_UNIQUE_SIZES",payload:products})
        dispatch({type:"GET_MIN_MAX_PRICE",payload:products})
        dispatch({type:"GET_UNIQUE_CATEGORIES",payload:products})
    
    },[products])
   
   

    useEffect(()=>{
        dispatch({type:"FILTER_PRODUCTS"})
    },[state.filters])

    useEffect(()=>{
        dispatch({type:"SORT_PRODUCTS"})
    },[state.sort])

   
    return(
        <FilterContext.Provider value={{...state,updateFilterValue,updateSort,clearFilter}}>{children}</FilterContext.Provider>
    )
}

const useFilterContext=()=>{
    return useContext(FilterContext)
}

export {FilterContext,FilterProvider,useFilterContext}