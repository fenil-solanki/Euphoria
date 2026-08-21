import React,{useState} from 'react'
import { TiTick } from "react-icons/ti";

const Colors = ({curColor,updateFilterValue}:any) => {
  const [selectedColor, setselectedColor]:any = useState(false)
  const updateColorValue=(e:any)=>{
    
  
    selectedColor?setselectedColor(false):setselectedColor(true)
    updateFilterValue(e)
  }
  return (
    <button name="color" key={curColor} onClick={updateColorValue} id={curColor} value={curColor} className='h-6 w-6 rounded rounded-lg px-1.5 m-2.5 sm:m-0 sm:mb-2 border border-[#000] md:h-7 md:w-7 lg:text-xl lg:border-2 lg:h-9 lg:w-9 lg:mb-4' style={{ backgroundColor: curColor }}>
      {selectedColor?<TiTick id={curColor} className='color' name="color"></TiTick>:null}
    </button>
  )
}

export default Colors