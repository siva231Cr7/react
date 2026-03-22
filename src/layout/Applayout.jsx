import react from "react"; 
import Header from "../Component/Header";
import Footer from "../Component/Footer";
import { Outlet } from "react-router-dom";
import Storage from "../Store/Storage"; 


 const Applayout = ()=>{
    return (
       <Storage.Provider value={{Name :"my story started so be serious "}}>
          <Header/>
          <Outlet/>
          <Footer/>
       </Storage.Provider>
    );
 }

 export default Applayout;