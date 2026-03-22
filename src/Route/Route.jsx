import react from "react";
import {createBrowserRouter} from "react-router-dom";
import Applayout from "../layout/Applayout";
import Home from "../home/Homepage";
import Errorpage from "../Component/Errorpage";
// import ProductDetails from "../Component/ProductDetail"; 
import Imagepage from "../Image/imagepage";
import ComponentA from "../Components/ComponentA";
import { lazy, Suspense } from "react";
import Contact from "../Reactform/Contact";
import Expensive from "../Component/Expensive";

 
const ProductDetails = lazy(()=> import("../Component/ProductDetail"));
 const Route = createBrowserRouter([
    {
       path:"/",
       element:<Applayout/>,
       children: [
          {
             path:"/",
             element:<Home/>,
          },
          {
            path:"/productDetails/:productId",
            element:<Suspense fallback= {"<<<loading>>>"}>
                <ProductDetails/>
            </Suspense> 
          },
          {
            path:"/image",
            element:<Imagepage/>,
          },
          {
           path:"/propsdrilling",
           element:<ComponentA/>,
          },
          {
            path:"/Contact",
            element:<Contact/>,
          },
          {
            path:"/Expensive",
            element:<Expensive/>,
          },
       ],
       errorElement:<Errorpage/>
   },
 ]);
export default Route; 