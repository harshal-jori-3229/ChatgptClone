import React, { useEffect, useState } from 'react'
import { IoMdSunny, IoMdMoon } from "react-icons/io";

import "./Darkmode.css"

function Darkmode() {
    const [mode, setMode]=useState("dark-mode")

    function toggle(){
        if(mode === "dark-mode"){
            setMode("light-mode");
        }else{
            setMode("dark-mode");
        }
    }

    useEffect(()=>{
        document.body.className=mode
    },[mode])
  return (
    <button className='darkmodebtn' onClick={()=> {
        toggle()
        console.log(mode)
    }}> {mode === "dark-mode" ? <IoMdSunny /> : <IoMdMoon />}</button>
  )
}

export default Darkmode