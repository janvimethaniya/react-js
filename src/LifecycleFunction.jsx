import React,{useEffect,useState} from "react";
const LifecycleFunction=()=>{
    const [count,setCount]=useState(10)
    useEffect(()=>{
        setTimeout(()=>{
            setCount(15)
        },3000)
    })
    return(

        <div>
            <h3>count is---{count}</h3>
        </div>
    )
}
export default LifecycleFunction