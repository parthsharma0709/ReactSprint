
import { RecoilRoot, useRecoilValue, useSetRecoilState } from "recoil";
import { counterAtom, evenSelector } from "./store/atoms/counter";

function App(){
    return <div>
       <RecoilRoot>
       <Buttons/>
        <Counter/>
        <IsEven/>
       </RecoilRoot>
    </div>

}
 function Buttons(){

     const setCount=useSetRecoilState(counterAtom)

      function Increase(){
     setCount(c=>c+2);
      }

       function Decrease(){
           setCount(c=>c-1)
       }

    return <div>
        <button onClick={Increase}>Increase</button>
        <button onClick={Decrease}>Decrease</button>
    </div>
}

  function Counter(){
    const Count=useRecoilValue(counterAtom);
    return <div>
        {Count}
    </div>
  }

   function IsEven(){
    const even=useRecoilValue(evenSelector);
    return <div>
        {even ? "Even":"Odd"} 
    </div>
   }

export default App;