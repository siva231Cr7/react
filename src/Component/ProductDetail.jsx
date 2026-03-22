 import react,{useContext,useState,useEffect} from "react";
 import {useParams} from "react-router-dom";
 import useProductbyId from "../hook/useProductbyId";
 import {AppContext} from "../Context/AppContext";

 const ProductDetails = ()=>{
  const {productId} = useParams();

  const {text,setText} = useContext(AppContext);
  

//   const[ProductDetaildata,setProductDetaildata]=useState([]);


//   const fetchdata =async ()=>{
//   try{
//    const res =await fetch(`https://dummyjson.com/products/${productId}`);
//    const data =await res.json();
//    setProductDetaildata(data);
//   } catch (error) {
//    console.log("ProductDetaildata",ProductDetaildata);
//   }

//   }

//  useEffect(()=>{
//    fetchdata();
//  },[productId]);
  
//  console.log("Productdetaildata",ProductDetaildata);
  
const{ProductDetailData,isloading}=useProductbyId(productId);

if (isloading) {
  return <p>loading...</p>
}else {
  return   (
    <div  >
      <p>{text} </p>
         <section className="py-8 bg-white md:py-16 dark:bg-gray-900 antialiased">
    <div className="max-w-screen-xl px-4 mx-auto 2xl:px-0">
      <div className="lg:grid lg:grid-cols-2 lg:gap-8 xl:gap-16">

        {/* Image Section */}
        <div className="shrink-0 max-w-md lg:max-w-lg mx-auto">
          <img
            className="w-full dark:hidden"
            src={ProductDetailData?.thumbnail || "fallback-image.jpg"}
            alt={ProductDetailData?.title || "Product Image"}
          />
        </div>

        {/* Details Section */}
        <div className="mt-6 sm:mt-8 lg:mt-0">
          <h1 className="text-xl font-semibold text-gray-900 sm:text-2xl dark:text-white">
            {ProductDetailData?.title}
          </h1>

          <div className="mt-4 sm:items-center sm:gap-4 sm:flex">
            <p className="text-2xl font-extrabold text-gray-900 sm:text-3xl dark:text-white">
              ${ProductDetailData?.price}
            </p>

            {/* Rating */}
            <div className="flex items-center gap-1 mt-2 sm:mt-0">
              {[...Array(Math.round(ProductDetailData?.rating || 0))].map(
                (_, index) => (
                  <svg
                    key={index}
                    className="w-4 h-4 text-yellow-300"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.968a1 1 0 00.95.69h4.173c.969 0 1.371 1.24.588 1.81l-3.377 2.454a1 1 0 00-.364 1.118l1.287 3.968c.3.921-.755 1.688-1.54 1.118l-3.377-2.454a1 1 0 00-1.175 0l-3.377 2.454c-.784.57-1.838-.197-1.539-1.118l1.287-3.968a1 1 0 00-.364-1.118L2.98 9.395c-.783-.57-.38-1.81.588-1.81h4.173a1 1 0 00.95-.69l1.358-3.968z" />
                  </svg>
                )
              )}
            </div>
          </div>

          {/* Description */}
          <p className="mt-6 text-gray-500 dark:text-gray-400">
            {ProductDetailData?.description}
          </p>
        </div>

      </div>
    </div>
       </section>
    </div>
  )
}
 }

 export default ProductDetails;