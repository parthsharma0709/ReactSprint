
import { useRef } from "react";
import { useState } from "react";


function App(){
    const [currentCount,setCurrentCount]=useState(0);
    // const [timer,setTimer]=useState(0); // we can use this  timer method but as we can see we doesn't need to display timer on display it'e just storing the currrent value and just creating a overhead of re-render it will add an additionl re-rendering
      
const timer=useRef();

     function startClock(){
      let value= setInterval(()=>setCurrentCount(c=>c+1),1000)
    //    setTimer(value);
    timer.current=value;
     }
     function stopClock(){
        console.log(timer);
        clearInterval(timer.current);
     }
    return <div>
        {currentCount}
        <br/>
        <button onClick={startClock}>Start</button> <br/>
        <button onClick={stopClock}>Stop</button>
    </div>
}

export default App;