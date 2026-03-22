import react,{useState,useContext} from "react";
import ComponentB from "../Components/ComponentB";
import Storage from "../Store/Storage";


const ComponentA = ()=>{

const[Name,setName]=useState("siva"); 

const usedata = useContext(Storage);

    return (
        <div>
        <p> ComponentA  {usedata.Name} </p>
        <ComponentB Name={usedata.Name} setName={setName} />
        </div>
    );
}
export default ComponentA;