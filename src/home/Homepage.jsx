import react,{useContext} from "react";
import Product from "../Component/Product";
import Counter from "../Component/Counter";
import Input from "../Component/Input"; 
import {AppContext} from "../Context/AppContext";

const Home = ()=>{

    const {Name,text,setText} = useContext(AppContext);
     console.log("data from home",Name,text);
    return (
        <div>
            <p> {Name} </p>
            <p> {text} </p>
        <Product/>
         <Counter/>
         <Input/>
       </div>
    );
 };

 export default Home;