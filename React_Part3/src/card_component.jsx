import { useState } from "react";


function App(){
    const [showTimer,setShowTimer]=useState(true);

    return <div style={{display:"flex",background:"grey"}}>
      <Card >
        hi there
      </Card>
      <Card>
      <div style={{color:"green"}}> what do you want to post? <br/> <br/>
        <input type={"text"}></input>
      </div>
      </Card>
    </div>
}

function Card({children}){
    return <div style={{background:"black",borderRadius:10,color:"white",padding:10,margin:10}}>
        {children}
    </div>

}

export default App;
