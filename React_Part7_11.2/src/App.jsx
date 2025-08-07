
import {RecoilRoot, useRecoilValue, useSetRecoilState} from 'recoil';
import { counterAtom } from "./store/atoms/counter";

function App(){
return <RecoilRoot>
  <Counter/>
</RecoilRoot>
}



 function Counter(){
  
  return <div>
    <CurrentCount />
    <Increase />
    <Decrease/>
  </div>
 }

  function CurrentCount(){
    const count=useRecoilValue(counterAtom);
    return <div>
      {count}
    </div>
  }
  function Increase(){
    const setCount=useSetRecoilState(counterAtom)
    return <div>
      <button onClick={()=>setCount(c=>c+1)}>Increase</button>
    </div>
  }

   function Decrease(){
    const setCount=useSetRecoilState(counterAtom)
    return <div>
      <button onClick={()=>setCount(c=>c-1)}>Decrease</button>
    </div>
   }
export default App;

// in case of context API when state changes everything re-renders but our main goal is to minimize the numbers of  re-render that why we use recoil
// in recoil only the things  which have subscribed to the atoms  re-render not the complete state