import { useEffect, useState } from "react";

function App(){
    // consitional rendering
    let [counterVisible,setCounterVisible]=useState(true);

    useEffect(function(){
        setInterval(function(){
            setCounterVisible(c=>!c)
        },5000)
    },[])
    return <div>
    <h1>hii</h1>
        {counterVisible? <Counter></Counter> : null} 
    </div>

}
// mounting , re-rendering , mounting 
  function Counter(){
    const [count, setCount]=useState(0);
    // hooking into the lifecycle event of react

    console.log("counter"); // it will re-render

    // guard our setInterval from re-reneder
    useEffect(function(){
        console.log("on mount");
      let clock=  setInterval(function(){
        console.log("from inside setIntervel")
            setCount(count=>count+1)
        },1000)
        
        // unmount else every time a new clock is started and not stoped (cleanup)
        return function(){
            console.log("on unmount")
            clearInterval(clock)
        }

    },[]);  // dependency array, cleanup, fetch inside useEffect
     return <div>
        <h1>{count}</h1>
     </div>
  }

export default App;