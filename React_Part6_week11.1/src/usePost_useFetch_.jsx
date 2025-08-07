import { useState } from "react";
import { useFetch, usePost} from "./use_Fetch";


function App(){
    const [currentPost,setCurrentPost]=useState(1);
   const {post}=usePost();
   const {finalData,loading}=useFetch("https://jsonplaceholder.typicode.com/posts/" +currentPost );
     
   if(loading){
    return <div>
      Loading...
    </div>
     }

    return <div>
        {post.title} <br/> <br/>
        {post.id} <br/>
       <button onClick={()=>setCurrentPost(1)}>1</button>
       <button onClick={()=>setCurrentPost(2)}>2</button>
       <button onClick={()=>setCurrentPost(3)}>3</button>
       <button onClick={()=>setCurrentPost(4)}>4</button>
        <Poster finalData={finalData}/>
    </div>
}


function Poster({ finalData }){
     return <div>
        {finalData.title}
     </div>
}
export default App;

