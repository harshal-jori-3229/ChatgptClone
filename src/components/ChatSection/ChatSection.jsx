
import React, { useContext } from "react";
import './ChatSection.css'
import Darkmode from "../DarkMode/Darkmode";
import { IoSendSharp } from "react-icons/io5";
import { dataContext } from "../../context/UserContext";
import user from "../../assets/user.png"
import ai from "../../assets/ai.png"
function ChatSection() {

  let {sent, input, setInput, showresult, resultData, setResultData, recentPrompt, loading}=useContext(dataContext)
  return (
    <div className="chatsection">
        <div className="topsection">
            {!showresult?<div className="headings">
                <span>Welcome!  </span>
                <span>Your personal AI assistant is here.  </span>
                <span>What would you like to accomplish today?</span>
            </div>:<div className="result">
                <div className="userbox">
                    <img src={user} alt="" width="50px" />
                    <p>{recentPrompt}</p>
                </div>
                <div className="aibox">
                    <img src={ai} width="60px" alt="" />
                    {loading?<div className="loader"><hr /><hr /><hr /></div>:<p>{resultData}</p>}
                    
                </div>
            </div>
            
        }
            
        </div>
        <div className="bottomsection">
            <input onChange={(e)=>setInput(e.target.value)} value={input} type="text" placeholder="Enter a Prompt" />
            {input?<button id="sendbtn" onClick={()=>{
             sent(input)
            }}><IoSendSharp /></button>:null
            }
            
            <Darkmode />
        </div>
    </div>
  );
}

export default ChatSection;
