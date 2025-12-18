import React from 'react'
import { GoLightBulb } from "react-icons/go";
import { FaUserTie } from "react-icons/fa6";
import { LuSettings } from "react-icons/lu";
const Navbar = () => {
  return (
    <>
    <div className='nav flex items-center justify-between px-[70px] h-[70px] border-grey-700 border-b-[1px] '>
        <div className='logo'>
       <div className='img text-[20px] font-bold text-purple-500'> ComGen</div>
        </div>
        <div className='icons items-center flex gap-4'>
          <div className='icon'><GoLightBulb /></div>
          <div className="icon"><FaUserTie /></div>
          <div className="icon"><LuSettings /></div>
        </div>
        </div>
    
    </>
  )
}

export default Navbar