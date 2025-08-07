import { useEffect, useState } from "react";

function App(){
    const [count, setCount]=useState(0);
    function increase() {
        setCount((c) => {
            console.log("increase has been called " + c);
            return c + 1;
        });
    }
    
     useEffect(()=>{
          console.log("from inside clock")
       const clock= setInterval(increase,1000);

       return function(){
        clearInterval(clock);
       }
     },[]) // this effect will run on mount bcoz dependency arrat is empty


    return ( <div>
        <Notu count={count} increase={increase}/>
    </div>
    )
}

  
 function Notu({count,increase}){
    return <div>
        <button onClick={increase}>
            <img src={"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAY1BMVEUAAAD///90dHT8/PxKSkpbW1tiYmL39/fX19dpaWnd3d3y8vLm5uYlJSVvb2/Hx8d7e3uWlpYZGRlTU1MgICAqKirNzc20tLTBwcGCgoKtra2hoaE6OjqIiIhBQUEyMjIRERHNIWdrAAAEQUlEQVR4nO3ca3eiMBAG4BQQsoCi1aq1rfr/f+XKcVe5ZCbDZAbZs7wf+8E+B2IukxjzJpNyX1X7PJP5MCPyKXZ9MbfsFieRj5NAxRvzSJILfKAEam0a+S7DP1AA9WVaScIbVjiq/GijTHi7Ckd1HtTtBU4AteiirsFtPRhV7roo8/VKVFwcP5Nui6q7qyQ6FvFLUOVp1fc8k574b5GJymzqeETtLBd7Zu/AQsWHrU90T3JgsRiouPqmkep8HBms4Sib0kl1tnt1VPY5jFQnGvqwBqKqZLjJmPNREdWcowzLz6CHNQSV/eKabt1WoYOyA750/VwGtHc6Kr+EmIx5t/KoKoxUh9zcqSh7DUcZ6hskoqwA6ZZKElUGtfFnlrRVBQlVnGVMt6GQpCKh1v7/Rs1KCtVbGoRkI4PKJU3GELorPypmjcFwLv4Bx486yZooL9CLKqVNxnhXFF5UJI9KQ1H7qzzK27H7UAMn5LRsw1BCY143npHZg1JoUXU8rQpH5d5lMC+eCR+OEh1gmsH7KhzVL/NIhY8SHvWaQXsFFPWjh1pzURmxtsLJGRuWMZR910OhXRWGOiia0MI2hlJsUvi8GEMFLok9YaJUTQapwyAoheldM0hLR1AC1QMsSGUBQakNfPf8sFCCS1BXIhZKaS41aRTSUSEodOslPCm8pYSgAsqulCzgjmpGzaj/HTXJLmFGzagZNaMamWTnOaOIqFilMDxx1BYuBv1jqKx32G4CqEKxjlcnYaGE9/l6KHg7+XWoCwcVeozElyW87QejVMuwdeACFYzaK5tYKOWamTEHBkp8Q7sb+DQvjGIfdaMGLuXBKOVRBtu0hVFK+4/P7BgobZMx4HwYRClX0euAXTqIUt0tugfcMwJRjOO4QwNuREKoTP3Lh0yIIVSut6f9yDs0JEOoEZoUPNBAKOW58D1Q9wmhxjCBG5HA30d5e+D7c6Ni5eLG36zcnbobpXRCqR/3QRw3SnWfvRn3QRwnqhjLZIxz8edEqc/vnnE+Khcq117HNOLs1V0o5S3RdlyjsgOlvrZqx/EF7KO0l+vdOKovfdQIE6l2+quaHmrkl1ent1TuovLl+Khe/aWDkj58TksSo6iRBuJuIgw12pjXzQZGjTi8oCozDVNbZSZiaqkeqFj5uJQ/67iL0i7lU/JYnP5B5UK/AAvLOW+iKvViFC0f1QNVvLw5PbMu7ij7kqEFSmJrlE1X0YSySq3QZTPCmVHUzChqZhQ1M4oaJiomZlTU5pwQcqb8EloORdw2ZV5FxURZ0obEjn6ZhATqjXTmxPeDVWkUqdAO76froDJCIWTJvXKN3U8RHhX3QfFRsXdNtmBf1sXv0csrbrryb/ELGGaOOGrgpUVCKLxZsRtUIApThZgCZwkWuFvlzOzKRVBvhbPA/TnkXid51O1LGHW60WUUfHmmwCQvPzS6rMVB4JbR32FhQiUbG/N3AAAAAElFTkSuQmCC"}
            
             width={20} height={20}></img>
        </button>
        <span >{count}</span>
    </div>
 }

export default App;