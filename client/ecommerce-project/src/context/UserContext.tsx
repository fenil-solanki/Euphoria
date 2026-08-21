'use client'
import { createContext, useContext, useEffect ,useReducer} from "react";
import reducer from "../reducer/UserReducer"
import axios from "axios";

const initialState:any={
    userInfo:[],
    userEmail:"",
    userWishlist:[],
    isLoggedIn:false,
}
const UserContext=createContext(initialState)


const UserProvider=({children}:any)=>{
    // const {setData}=useCartContext();
    // console.log(setData)
    const [state, dispatch]:any = useReducer(reducer, initialState)
    // console.log(userTempCart)

    useEffect(()=>{
        if(state.isLoggedIn){
            console.log("User logged in......")
            sessionStorage.setItem("user",state.userEmail)
        }
        
    },[state.isLoggedIn])

    const findByEmail=async(email:String)=>{
        try{
            const userdata:any={
                email
            }
            console.log("User data from fornt end : ",userdata)
            const res = await axios.get("http://localhost:5000/finduseremail", {params: userdata})
            const userData=await res.data;
            console.log(userData)

            handleLogin(userData)
        }catch(e){
            console.log(e)
        }
    }

    useEffect(()=>{
        const email:any=sessionStorage.getItem("user")
        if(email!=="" || email.length!==0){
        findByEmail(email)   
        }
    },[])

    useEffect(()=>{
        async function fetchMyAPI() {
            try{
                console.log("Wish list id from front end : ")
                const res = await axios.post("http://localhost:5000/updatewishlist", {id:state.userInfo._id,wishlist:state.userInfo.wishlist})
                const updatedWishlist=await res.data;
                console.log(updatedWishlist)
            }catch(e){
                console.log(e)
            }
          }

          state.isLoggedIn?fetchMyAPI():null

          console.log(state.userInfo)
        
    },[state.userInfo.wishlist])

    const handleSignup=()=>{

    }

    const updateWishList=(id:String)=>{
        dispatch({type:"UPDATE_USER_WISHLIST",payload:id})
    }

    const updateUserData=async(userObj:any)=>{
        try{
            console.log(userObj)
            const oldEmail=state.userEmail;
            const res:any = await axios.post("http://localhost:5000/updateuser",{id:state.userInfo._id,data:userObj})
            const data=await res.data
            console.log(res)
            console.log(data)
            const oldEmailCartData:any=localStorage.getItem(oldEmail)
            const orgData=JSON.parse(oldEmailCartData)
            sessionStorage.setItem("user",data.email)
            console.log("ORG data : ",orgData)
            localStorage.setItem(data.email,JSON.stringify(orgData))
            dispatch({type:"UPDATED_USER",payload:data})
            localStorage.removeItem(oldEmail)
            alert("Data updated successfully.")
          }catch(e){
            console.log(e)
            alert("Sorry, something went wrong.")
          }
        // dispatch({type:"UPDATE_USER_WISHLIST",payload:id})
    }


    const handleLogin=(userData:any)=>{
        console.log(userData)
        const exist:any=localStorage.getItem(userData.user[0].email)
        const existCart:any=JSON.parse(exist);
        console.log(existCart)
        // console.log(existCart.length)
        if((existCart==null || existCart==undefined) || existCart.length==0){
            console.log("if called")
            console.log(userData.user)
            console.log(userData.user[0])
            console.log(userData.user[0].email)
            localStorage.setItem(userData.user[0].email,JSON.stringify([]))
        }else{
            console.log("Else called")
            dispatch({type:"SET_USER",payload:userData})
            const data:any=localStorage.getItem(userData.user[0].email);
            const orgData=JSON.parse(data)
            // setCart(orgData)
        }
        dispatch({type:"SET_USER",payload:userData})
    }

    // const updateUserCart=async(userTempCart:any)=>{
    //     try{
    //         console.log(userTempCart)
    //         const res = await axios.put("http://localhost:5000/updatecart", {_id:state.userInfo._id,email:state.userEmail,cart:userTempCart})
    //         console.log(res)
    //     }catch(e){
    //         console.log(e)
    //     }
    // }

   const handleLogOut=()=>{
    //     console.log(state.userCart.length)
    //     console.log(userTempCart2.length)
    //     if(state.userCart.length!=userTempCart2.length){
    //    const updatedTempCart=userTempCart2.map((curElem:any)=>{
    //     if('_id' in curElem){
    //         console.log("_id is present")
    //         console.log(curElem)
    //         delete curElem['_id']
    //         return curElem
    //     }
    //     return curElem
    //    }
    //    )
    //    console.log(updatedTempCart)
    // localStorage.removeItem(state.userEmail);
        // updateUserCart(updatedTempCart)
        // }
        dispatch({type:"REMOVE_USER"})  
        sessionStorage.clear()
   } 

    return(
        <UserContext.Provider value={{...state,handleSignup,handleLogin,handleLogOut,updateWishList,updateUserData}}>{children}</UserContext.Provider>
    )
}

const useUserContext=()=>{
    return useContext(UserContext)
}

export {UserContext,UserProvider,useUserContext}