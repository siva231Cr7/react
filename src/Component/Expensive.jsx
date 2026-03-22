import react,{useState,useMemo} from "react";


const Expensive = ()=>{

const[count,setCount]=useState(0);
const[text,setText]=useState("");

const ExpensiveCalculation = useMemo(()=>{
      console.log("running opertion...");
        let total =0;
      for (let i=0; i< 200000; i++) {
       total+=count;
      }
      return total;
    },[count]);

// const ExpensiveCalculation = () => {
//   console.log("running opertion ");
//     let total =0;
//   for (let i=0; i< 200000; i++) {
//    total+=count;
//   }
//   return total;
// }


 return (
    <div>
       <div>
        <h1>Counter</h1>
       <button onClick={()=> setCount(count+1) }> click </button>
     
      <input type=" text" 
      name="text"
      id="text"
      onChange={(e)=> setText(e.target.value)}
      />

       <div>ExpensiveCalculation {ExpensiveCalculation} </div>
       </div>
    </div>
 );
}

export default Expensive;