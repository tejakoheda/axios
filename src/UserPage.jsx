import { useEffect, useState } from "react"
const details="https://jsonplaceholder.typicode.com/posts"

const userpage = () => {
    const [user,setUser]=useState(details)

    const userHandler=async()=>{
        const response=await fetch(details)
        const newData=await response.json()
        setUser(newData)}

        useEffect(()=>{
        },[])
  return (
    <div>userpage</div>
  )
}

export default userpage