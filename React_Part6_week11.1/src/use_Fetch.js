import { useState,useEffect } from "react";

 export function usePost(){
    const [post,setPosts]=useState({});

    async function getPosts(){
       const response=await fetch("https://jsonplaceholder.typicode.com/posts/12");
       const json= await response.json();
       setPosts(json);
    }

    useEffect(()=>{
        getPosts();
    },[]);

    return {
        post:post
    }
 }

 export function useFetch(url,retryTime=10){
    const [finalData, setFinalData]=useState({});
    const [loading , setLoading]=useState(true);

    async function getDetails() {
        setLoading(true);
        const response=await fetch(url);
        const json=await response.json();
        setFinalData(json);
        setLoading(false);
    }

    useEffect(()=>{
        getDetails();
    },[url]);

    // useFetch with re fetching what if data of backend is updating in case of real time application 

    useEffect(()=>{
        setInterval(getDetails,retryTime*1000);
    },[url,retryTime])

    return {
        finalData:finalData,
        loading:loading
    }

 }