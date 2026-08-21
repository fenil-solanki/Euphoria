import React from 'react'

const UserReducer = (state:any,action:any) => {
  switch(action.type){
    case "SET_USER":
        console.log(action.payload)
        // console.log(action.payload.cart[0].cart)

        return{
            ...state,
            userInfo:action.payload.user[0],
            // userCart:action.payload.cart[0].cart,
            userEmail:action.payload.user[0].email,
            isLoggedIn:true
        }

      case "SET_USER_WISHLIST":
        return{
          ...state,
          wishlist:action.payload
        }

      case "UPDATE_USER_WISHLIST":
        let tempUserWishlist:any=[...state.userInfo.wishlist];

        console.log("Before updateing user wishlist : ",tempUserWishlist)

        let tempUserWishlist2=[];

        if(tempUserWishlist.includes(action.payload)){
          for (let index = 0; index < tempUserWishlist.length; index++) {
            if(tempUserWishlist[index]!==action.payload){
              tempUserWishlist2.push(tempUserWishlist[index])
            }
          }
        }else{
          for (let index = 0; index < tempUserWishlist.length; index++) {
              tempUserWishlist2.push(tempUserWishlist[index])
          }
          tempUserWishlist2.push(action.payload)
        }

        console.log("Updated user wishlist : ",tempUserWishlist2)

        return{
          ...state,
          userInfo:{
            ...state.userInfo,
            wishlist:tempUserWishlist2
          }
        }


    case "UPDATED_USER":
      return{
        ...state,
        userInfo:{
          ...state.userInfo,
          name:action.payload.name,
          email:action.payload.email,
          password:action.payload.password,
          contactno:action.payload.contactno
        }
      }

    case "REMOVE_USER":
        return{
          ...state,
          userInfo:[],
          userEmail:"",
          // userCart:[],
          isLoggedIn:false,
        }

    default:
        return state
  }
}

export default UserReducer