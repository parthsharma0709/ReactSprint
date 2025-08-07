import { useState } from "react";


function App(){
    return (
        <div style={{background:"#dfe6e9",height:"100vh"}}>
            <ToggleMessage/> <br/>

            <ToggleMessage/> <br/>
            <ToggleMessage/>
        </div>
        
    )

}

   

  const ToggleMessage=()=>{
    const [isVisisble,setIsVisible]=useState(false);

    // function parth(){
    //     setIsVisible(!isVisisble);
    //    }
       
    return (
        <div>
            <button onClick={()=>setIsVisible(!isVisisble)}>Toggle
             Message</button>
             {isVisisble && <p>here is ur msg which will conditionally rendred</p>} 
        </div>
    )
  }
   
  
export default App;