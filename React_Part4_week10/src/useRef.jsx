import { useRef } from "react";
// in react useRef() is a hook that provides  a way to create a refrence to a value or a DOM element that persists across renders  but doesn't trigger a re-render when the value changes

function App(){
     const inputRef=useRef();

     function focusOnInput(){
        inputRef.current.focus();
     }

     return <div>
        sign up
        <input ref={inputRef} type={"text"}></input>
        <input type={"text"}></input>
        <button onClick={focusOnInput}>Submit</button>
     </div>
}

export default App;

// useRef() refrence to a value , such that whne u change the value , the component doesn't re-render