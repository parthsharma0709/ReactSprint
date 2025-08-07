import { useState } from "react";

function App(){
  return <div>
    <LightBulb/>
  </div>

}

 function LightBulb(){
  const [bulbOn,setBulbOn]=useState(true);
  return <div>
    <BulbState bulbOn={bulbOn}/>
    <ToggleBulbState setBulbOn={setBulbOn}/>
  </div>

 }

 function BulbState({bulbOn}){
  return <div>
    {bulbOn? "BULB ON":"BULB OFF"}
  </div>
 }
 
  function ToggleBulbState({setBulbOn}){
    function Toggle(){
      setBulbOn(c=>!c);
    }

    return <div>
      <button onClick={Toggle}>Toggle the bulb</button>
    </div>
  }

export default  App;