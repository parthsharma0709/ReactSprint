import { useState } from "react";
import { usePrev } from "./use-prev-wrong";

function App(){
   const [state,setState]=useState(0); // 4=>5
   const prev=usePrev(state);// 4

   return <div>
    <p>{state}</p>
    <button onClick={()=>{setState(c=>c+1)}}>Click Me</button>
    <p>the previous value is {prev}</p>
   </div>
}


export default App;