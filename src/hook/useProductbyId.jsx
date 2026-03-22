import react from "react";
import {useState,useEffect} from "react";

const useProductbyId = (productId)=>{

    const[ProductDetailData,setProductDetailData]=useState([]);
    const[isloading,setIsloading]=useState(false);

 const fetchdata =async ()=>{
    try{
        setIsloading(true);
    const res =await fetch (`https://dummyjson.com/products/${productId}`);
    const data =await res.json();
    setProductDetailData(data);
    setIsloading(false);
    }catch (error) {
   console.log("internal server error",error);
   setIsloading(false);
    }
 }
useEffect(()=>{
  fetchdata();
},[productId]);
 
console.log("ProductDetaildata",ProductDetailData);

    return {ProductDetailData,isloading}
} 

export default useProductbyId;