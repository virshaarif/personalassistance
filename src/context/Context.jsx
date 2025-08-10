import React, { createContext, useState } from "react";
import runChat from "../config/gemini";
 
export const Context = createContext();
const ContextProvider = (props) => {

    const [input, setInput] = useState("");
    const [recentPrompt, setRecentPrompt] = useState("");
    const [prePrompts, setPrevPrompts] = useState([]);
    const [showResult, setShowResult] = useState(false);
    const [loading, setLoading] = useState(false);
    const [resultData, setResultData] = useState("");    
    
    
    const delayPara=(index,nextWord  )=>{
setTimeout(function(){
setResultData(prev=>prev+nextWord);                                       
},75*index )
    }

    const newChat = () => {
        setResultData("");
        setShowResult(false);
        setRecentPrompt("");
        setInput("");
        setLoading(false);
    }
 
    const onSent = async (prompt) => {
        setResultData("")
        setLoading(true)
        setShowResult(true)
        
        // Use prompt parameter if provided, otherwise use input state
        const actualPrompt = prompt || input;
        setRecentPrompt(actualPrompt);
        
        // Add to previous prompts if it's not empty
        if (actualPrompt.trim()) {
            setPrevPrompts(prev => [...prev, actualPrompt]);
        }
        
        try {
            console.log("Sending to API:", actualPrompt);
            const response = await runChat(actualPrompt);
            console.log("API Response:", response);
            
            // Format the response for bold text
            let responseArray = response.split("**");
            let newResponse = "";
            
            for(let i = 0; i < responseArray.length; i++) {
                if(i === 0 || i % 2 === 0) {
                    newResponse += responseArray[i];
                } else {
                    newResponse += "<b>" + responseArray[i] + "</b>";
                }
            }
            let newResponce2 = newResponse.split("*").join("<br>");
            let newResponceArray = newResponce2.split(" ");
            
            // Clear resultData first for the typing effect
            setResultData("");
            
            for(let i = 0; i < newResponceArray.length; i++) {
                const nextWord = newResponceArray[i];
                delayPara(i, nextWord + " ");
            }
            
        
        } catch (error) {
            console.error("API Error:", error);
        } finally {
            setLoading(false);
            setInput("");
        }
    }
    

    
    
    const contextValue = {
        onSent,
        recentPrompt,
        showResult,
        loading,
        resultData,
        setInput,
        input,
        prePrompts,
        setPrevPrompts,
        setRecentPrompt,
        newChat
    }
    
    return (
        <Context.Provider value={contextValue}>
            {props.children}
        </Context.Provider>
    )
}
export default ContextProvider