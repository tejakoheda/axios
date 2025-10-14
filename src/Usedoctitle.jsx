import { useEffect } from "react"
const Usedoctitle = (count) => {
   useEffect(()=>{
        document.title=`count:${count}`
    },[count])
}

export default Usedoctitle