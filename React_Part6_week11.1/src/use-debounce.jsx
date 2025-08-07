import { useRef } from "react";

function useDebounce(originalFn){
    const currentClock=useRef()
    const fn=()=>{
        clearTimeout(currentClock);
        currentClock.current=setTimeout(originalFn,2000)
    }
    return fn;
}

function App(){
 function sendDataToBackend(){
    fetch("api.amazon.com/search/")
 }
 const deBounceFn=useDebounce(sendDataToBackend);
 return <div>
    <input type="text" onChange={deBounceFn}></input>
 </div>
}


export default App;