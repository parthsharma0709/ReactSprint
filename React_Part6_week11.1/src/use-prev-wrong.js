import { useEffect } from "react";
import { useRef } from "react";

export function usePrev(value){
   const ref=useRef();

   useEffect(()=>{
    ref.current=value;
   })
   return ref.current;
}

// it returns first then the useEffect hook is implemented