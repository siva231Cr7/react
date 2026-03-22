import react from "react";
import ComponentC from "../Components/ComponentC";

const ComponentB = ({Name,setName})=>{
    return (
        <div>
         <p> ComponentB {Name} </p>
         <button onClick={()=> setName("shivan") }> change </button>
        <ComponentC Name={Name} setName={setName} />
        </div>
    );
 };

export default ComponentB;