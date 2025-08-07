// u should never use the hook inside a native function either use it inside a component or inside a custom hook( a hook which u have created) 

import { useState } from "react"

// custom hook

function useCounter(){
  const [count ,setCount]=useState(0)

  function Increase(){
    setCount(c=>c+1);
  }
  function Decrease(){
    setCount(c=>c-1)
  }

  return {
    count:count,
    Increase:Increase,
    Decrease:Decrease
  }
}

function App(){
return <div>
  <Counter/>
  <Counter/>
  <Counter/>
</div>
}
  
function Counter(){
  const {count,Increase,Decrease}=useCounter();
  return <div>
    {count} <br/>
    <button onClick={Increase}>Increase</button>
    <button onClick={Decrease}>Decrease</button>
  </div>
}
export default App;