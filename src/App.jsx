import { useState } from "react";



function App(){

const [count,setCount] = useState(0)

const [obtmarks,setObtmarks] = useState (0)
const [totalmarks,setTotalmarks] = useState (0)
const [percentage,setPercentage] = useState (0)

function increment(){
  setCount(count +1)
}

function decrement(){
  setCount(count -1)
}

function calculatepercentage(e){
e.preventDefault()
setPercentage((obtmarks / totalmarks) * 100)
}

  return(
    <div>
      <h1> React Firt Project </h1>
      <h2>counter: {count}</h2>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button><hr />
      <div>
        <form onSubmit={calculatepercentage} >
        <input type="text" name= "obtmarks" id="obtmarks" placeholder="Enter obt marks" onChange={(e)=> setObtmarks(e.target.value)}/>  
        <input type="text" name= "totalmarks" id="totalmarks" placeholder=" Total marks" onChange={(e)=> setTotalmarks(e.target.value)}/>  <br />
        <button>Percentage</button>

        <h1>percentage : {percentage}</h1>
        
        </form>
      </div>
    </div>
  )
}

export default App;