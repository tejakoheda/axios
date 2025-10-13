import { useState, useEffect } from "react" 
const App = () => {
          const[state, setState] = useState("Hyderabad");

  useEffect(() => {
    if(state === "Hyderabad"){
      setState("Bangalore");
    }else{
      setState("delhi");
    }
  },[]);

  return (
    
      <h1>My City is {state}</h1>
    
  )
}

export default App