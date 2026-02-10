import React, { useEffect, useState } from 'react'

const UseWindowSize = () => {
    const[windowSize,setWindowSize]=useState({
        width:undefined,
        height:undefined
    });

    useEffect(()=>{
        const handleResize=()=>{
            setWindowSize({
                width:window.innerWidth,
                height:window.innerWidth
            })
        }

        handleResize();
        window.addEventListener("resize",handleResize);

        return()=>window.removeEventListener("resize",handleResize)
    },[])

  return windowSize;
}

export default UseWindowSize