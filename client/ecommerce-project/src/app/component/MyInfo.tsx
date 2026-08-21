import React,{useState} from 'react'

const MyInfo = ({userInfo,updateUserData}:any) => {

   const [tempUserInfo, settempUserInfo] = useState({name:userInfo.name,email:userInfo.email,contactno:userInfo.contactno,password:userInfo.password})
    

   const focusInputData=(e:any)=>{
      console.log(e)
      const focusInput:any=document.getElementById(e.target.name);
      console.log(focusInput)
      focusInput.focus()
   }
   const changeData=(e:any)=>{
      console.log(e)
      const name=e.target.name
      const value=e.target.value
      console.log(name)
      console.log(value)
      settempUserInfo({...tempUserInfo,[name]:value})
   }

   console.log(typeof userInfo.contactno)
   console.log(typeof tempUserInfo.contactno)

   const validateUserData=()=>{
      let validInfo=true
  
      // validation for user name
  
  
      var regexPattern = /^[^\s][a-zA-Z\s]+[^\s]$/;
  
  if(regexPattern.test(tempUserInfo.name))
    {
      validInfo=true;
    }
  else
    {
    alert("Enter a Valid Username");
    validInfo=false;
    return false
    }
  
    // validation for password
  
    if(/^[\w@#&]+$/.test(tempUserInfo.password)){
      validInfo=true
    }else{
      alert("You have entered invalid password!")
      validInfo=false
      return validInfo
    }
  
      // validation for email
  
      if (/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(tempUserInfo.email))
      {
        validInfo=true
      }else{
        alert("You have entered an invalid email address!")
        validInfo=false
        return validInfo
      }
  
      // validation for contact number
  
      if(/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/g.test(tempUserInfo.contactno)){
        validInfo=true
      }else{
        alert("You have entered invalid contact number!")
        validInfo=false
        return validInfo
      }
      
  
      return validInfo
       
     }

  const checkData=()=>{
    let differ=false;
    if(userInfo.name!==tempUserInfo.name){
      differ=true;
    }
    if(userInfo.email!==tempUserInfo.email){
      differ=true;
    }
    if(userInfo.password!==tempUserInfo.password){
      differ=true;
    }
    if(userInfo.contactno!==Number(tempUserInfo.contactno)){
      differ=true;
    }
    
    return differ
  }

   const saveChanges=(e:any)=>{
      e.preventDefault()

      const result=validateUserData()

      if(result===true){
       const differData=checkData()
      if(differData){
        const userData={name:tempUserInfo.name,email:tempUserInfo.email,password:tempUserInfo.password,contactno:tempUserInfo.contactno}
        console.log("Go to update user data.")
        updateUserData(userData)
      }else{
        alert("Please update your data...")
      }
      
      }

   }

  return (
    <div className='px-2.5 sm:px-0'>

                     <h3 style={{color:"#3C4242"}} className='text-3xl font-semibold'>My Info</h3>
                     <h4 style={{color:"#3C4242"}} className='text-2xl font-semibold mt-5'>Contact Details</h4>

                     <div className='my-7'>
                        <p className='text-lg font-semibold' style={{color:"#807D7E"}}>Your Name</p>
                        <input style={{color:"#3C4242"}} onChange={changeData} className='mt-2 text-lg w-[70%] font-semibold focus:outline-none' value={tempUserInfo.name} id='name' name="name"></input>
                        <button name='name' onClick={focusInputData} className="float-right">Change</button>
                     </div>

                     <div className='my-7'>
                        <p className='text-lg font-semibold' style={{color:"#807D7E"}}>Email Address</p>
                        <input style={{color:"#3C4242"}} onChange={changeData} className='mt-2 text-lg w-[70%] font-semibold focus:outline-none' value={tempUserInfo.email} id='email' name="email"></input>
                        <button name='email' onClick={focusInputData} className="float-right">Change</button>
                     </div>

                     <div className='my-7'>
                        <p className='text-lg font-semibold' style={{color:"#807D7E"}}>Phone Number</p>
                        <input style={{color:"#3C4242"}} onChange={changeData} className='mt-2 text-lg w-[70%] font-semibold focus:outline-none' value={tempUserInfo.contactno} id='contactno' name="contactno"></input>
                        <button name='contactno' onClick={focusInputData} className="float-right">Change</button>
                     </div>

                     <div className='my-7'>
                        <p className='text-lg font-semibold' style={{color:"#807D7E"}}>Password</p>
                        <input style={{color:"#3C4242"}} type='password' onChange={changeData} className='mt-2 text-lg w-[70%] font-semibold focus:outline-none' value={tempUserInfo.password} id='password' name="password"></input>
                        <button name='password' onClick={focusInputData} className="float-right">Change</button>
                     </div>

                     <div>
                        <button onClick={saveChanges} className='bg-[#8A33FD] px-12 py-3 mt-5 mb-9 rounded-lg' style={{color:"#fff"}} >Save Changes</button>
                     </div>
                     </div>
  )
}

export default MyInfo