/* eslint-disable react/jsx-key */
import { useState } from "react";
import { PostComponent } from "./App";


function App(){
    const [posts,setPosts]=useState([]);
     
     const PostComponents=posts.map(post=> <PostComponent
        name={post.name}
        subtitle={post.subtitle}
        time={post.time}
        image={post.image}
        description={post.description}
     />)

     function addPosts(){
        setPosts([...posts,{
            name:"harkirat",
            subtitle:"100 followers",
            time:"2m ago",
            image:"",
            description:"what to know how to win big? check out how these folks won $6000 in bounties"
        }])
     }

     return (
        <div style={{background:"#dfe6e9",height:"100vh"}}>
            <button onClick={addPosts}>Add Post</button>
            <div style={{display:"flex",justifyContent:"center"}}>
                <div>
                    {PostComponents}
                </div>
            </div>
        </div>
     )
}
export default App;