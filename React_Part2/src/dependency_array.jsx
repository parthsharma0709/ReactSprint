/* eslint-disable react/prop-types */
import {  useEffect } from "react";
import { useState } from "react";

export default function App(){
    const [count ,setCount]=useState(0);
    const [count2,setCount2]=useState(0);

    function Increase(){
        setCount(c=>c+1);
    }
    function Decrease(){
        setCount2(c=>c-1);
    }

    return <div>
        <Counter count={count} count2={count2}/>
        <button onClick={Increase}>Increase Count</button>
        <button onClick={Decrease}>Decrease Count</button>
    </div>
}

 function Counter(props){
    useEffect(function(){
        console.log("mount");

        return function(){
            console.log("unmount")
        }
    },[])

    useEffect(function(){
        console.log("count has changed")

        return function(){
            console.log("cleanup inside second effect");
        }

    },[props.count])

    return <div>
    Counter1 {props.count} <br/>
    Counter2 {props.count2} <br/>
    </div>
 }