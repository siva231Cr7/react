import React,{useState} from "react";


const Input = ()=>{

const[userdata,setUserdata]=useState(
    {
        Name:"",
        Email:"",
    }); 

 const[data,setData]=useState([]);
 console.log("data",data);

    return (
        <div>
          <section className="flex flex-col gap-5  shawd-lg border p-7">
            <div className="flex flex-col gap-5">
             <h1 className="text-3xl font-bold text-center"> Input section </h1>   
            <label htmlFor="Name">Name:</label>
             <input type="text"
             name="Name"
             id="Name"
             placeholder="enter your name...." 
             className="px-2 py-2 rounded-lg border "
             onChange={(e)=>{
                setUserdata((prev)=>{
                    return{...prev,Name:e.target.value}; 
                });
             }}
             />
            </div>
            <div className="flex flex-col gap-5">
            <label htmlFor="Email">Email:</label>
             <input type="text"
             name="Email"
             id="Email"
             placeholder="enter your Email...." 
             className="px-2 py-2 rounded-lg border  "
             onChange={(e)=>{
                setUserdata((prev)=>{
                    return{...prev,Email:e.target.value}; 
                });
             }}
             />
            </div >
            <div className="flex flex-col gap-5">
                <button className="px-2 py-2 border rounded-lg bg-green-500 "
              onClick={()=>{
                setData((prev)=>{
                    return[...prev,userdata];
                })
              }}
             > submit </button>
            </div> 
            </section>
        </div>
    );
}

export default Input;