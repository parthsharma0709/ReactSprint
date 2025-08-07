import { useContext } from "react";
import { createContext } from "react";
import { useState } from "react";

const BulbContext=createContext(); // define the context here 


 // providing the context here

function BulbProvider({children}){
  const [bulbOn,setBulbOn]=useState(true);

  return <BulbContext.Provider value={{
    bulbOn:bulbOn,
    setBulbOn:setBulbOn
  }} >
   {children}
  </BulbContext.Provider>
  
}

function App(){
    return <div>
       <BulbProvider>
        <Light/>
       </BulbProvider>
    </div>
}

  function Light(){
    return <div>
        <LightBulb/>
        <LightSwitch/>
    </div>
  }

  function LightBulb(){
    const {bulbOn}=useContext(BulbContext); // consuming the context here
    return <div>
        {bulbOn?"Bulb On":"Bulb Off"}
    </div>
  }

  function LightSwitch(){
    const {setBulbOn}=useContext(BulbContext);421
    function Toggle(){
        setBulbOn(c=>!c)

    }
    
    return <div>
        <button onClick={Toggle}>Toggle the bulb</button>
    </div>
  }

export default App;