import { useState } from "react";

import Usedoctitle from "./Usedoctitle";
const Doctitiletwo = () => {

    const [count,setCount]=useState(0);
    Usedoctitle(count);



  return (
    <div>
        <button onClick={()=>setCount(count+1)}>count:{count}</button>
    </div>
  )
}

export default Doctitiletwo