import { useState } from "react"
import styled from "styled-components"
const State=()=>{
    const[name,setName]=useState("janvi")
    const[age,setAge]=useState(30)
    const setNewName=()=>{
        setName("abc")
    }   
    const H3 = styled.h3 `
   color:blue;
   background-color:yellow; `
   const Button =  styled.button `
   color:yellow;
   background-color:blue; `
   const Button1 =  styled.button `
   color:green;
   background-color:pink; ` 
    return(
<div>
<H3>Name is--{name}</H3>
<h3>Age is--{age}</h3>
<Button onClick={setNewName}>CHange Name</Button>
<Button1 onClick={()=>setAge(24)}>CHange Age</Button1>
</div>
    )
}
export default State