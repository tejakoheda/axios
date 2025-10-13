import { useState } from "react" 
const App = () => {
const [number, setNumber]=useState(0);

  return (
       <div>
      <h1>{number}</h1>
      <button onClick={()=>setNumber(number+1)}>increase</button>
            <button onClick={()=>setNumber(number-1)}>dec</button>

            <button onClick={()=>setNumber(0)}>reset</button>

    </div>
  )
}

export default App