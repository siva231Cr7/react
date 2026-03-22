import React,{useState} from "react";

const Counter = ()=>{
 
const[Name,setName]=useState("Ms Dhoni"); 

    return (
        <div className="p-12">
       <section >
         <h1 className="text-3xl font-bold"> Counter </h1>
         <h1 className="text-2xl "> {Name? "cr 7 Ronaldo" : "Ms dhoni" } </h1>
        <div>
            <button className={`px-2 py-2 border bg-yellow-500 ${Name?  "bg-red-500" :"bg-green-500" } `}
            onClick={()=>{
                setName(!Name)
            }}
            > post </button>
        </div>

       </section>

        </div>
    )
};

export default Counter;