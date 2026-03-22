import {createContext,useState} from "react";

export  const AppContext = createContext();

export const AppProvider = ({children})=>{
  
    const[text,setText]=useState("kali"); 
    const Name = "revamp 25"

const value = {
   Name,
   text,
   setText,
};


    return <AppContext value={value}> {children} </AppContext>
};

