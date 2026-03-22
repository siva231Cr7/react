import React from "react";
import {useState,useEffect} from "react";


const usefetchProductdata = ()=>{

    const [ProductsData,setProductsData]=useState([]);
    const[isloading,setIsloading]=useState(false); 

  const fetchdata =async ()=>{
    try{
      setIsloading(true);  
    const res =await fetch ("https://dummyjson.com/products");
    const data =await res.json();
    setProductsData(data.products)
     setIsloading(false);

    }catch (error) {
   console.log("internal server error",error);
   setIsloading(false);
    }
  }
useEffect(()=>{
  fetchdata();
},[]);
 
  
 console.log("ProductsData",ProductsData);

    return {ProductsData,isloading} 
};  

export default usefetchProductdata;