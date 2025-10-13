import { useRef  } from "react";
import { useEffect } from "react";

const App = () => {
  const data =useRef(null)
  const SubmitHandler=e=>{
    e.preventDefault()
    console.log(data.current.value)
  }
  useEffect(()=>{
    data.current.focus()
  },[])


  
  return (
    <div ><center>
            <form onSubmit={SubmitHandler}>
        <input type="text" ref={data}   /><br />
        <button type="submit">Submit</button>
      </form>
    </center>

    </div>
  )
}

export default App