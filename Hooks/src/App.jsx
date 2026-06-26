
import { useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
 
//let [count,setCount]= useState(0)
// useState(0)
// useEffect(()=>{
//   setTimeout(()=>{
//     setCount(++count)
//   },2000)
// },[count])




// let count=useRef(0)
// let [num, setNum]= useState(0)

// useEffect(()=>{
//   count.current = count.current +1
// })


//2nd use of useRef
let inputvalue= useRef("")
console.log(inputvalue);


return(
  <>
  
  {/* <h1>{count.current}</h1>
  <h1>{num}</h1>
  <button onClick={()=>{
    setNum(++num)
  }}>NUM</button> */}

  <input type="text" ref={inputvalue} value="Riya Chaudhary" />
  
  
  </>
)
}

export default App
