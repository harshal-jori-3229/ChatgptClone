import React, { useState } from 'react'
import { createContext } from 'react'
import run from '../gemini'
export const dataContext=createContext()

function UserContext({children}) {
    const[input, setInput]=useState("");
    const[showresult, setShowresult]=useState(false);
    const[loading, setLoading]=useState(false);
    const[resultData, setResultData]=useState("");
    const[recentPrompt, setRecentPrompt]=useState("");
    const[prevPrompt, setPrevPrompt]=useState([]);

    function newChat(){
      setShowresult(false);
      setLoading(false);
    }
    async function sent(input){
        setResultData("");
        setShowresult(true);
        setRecentPrompt(input);
        setLoading(true);
        setPrevPrompt(prev =>[...prev, input])
        let response = await run(input);
        setResultData(response.split("**")&&response.split("*"));
        setLoading(false);
        setInput("");
    }
    const data={
        input,
        setInput,
        sent,
        loading,
        setLoading,
        showresult,
        setShowresult,
        resultData,
        setResultData,
        recentPrompt,
        setRecentPrompt,
         prevPrompt,  
        setPrevPrompt,
        newChat
    }
   
  return (
    <dataContext.Provider value={data}>
       {children}
    </ dataContext.Provider>
  )
}

export default UserContext