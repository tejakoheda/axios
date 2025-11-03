import { useState,useEffect } from "react";


const App = () => {
    const[users,setUser]=useState([]);

useEffect(()=>{
    fetch(" https://jsonplaceholder.typicode.com/users")
    .then((response)=>response.json())
    .then((data)=>setUser(data))
    .catch((err)=>console.err("error",err))

})

  return (
    <div>
        <ol>
            {users.map((userr)=>(
                <li key={userr.id}>{userr.name}</li>
            ))}
        </ol>
<hr/>
        <ol>
            {users.map((userr)=>(
                <li key={userr.id}>{userr.email}</li>
            ))}
        </ol>

    </div>
  )
}

export default App