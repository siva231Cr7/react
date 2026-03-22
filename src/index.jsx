 import React from "react";
 import ReactDOM from "react-dom/client";
 import "./index.css";
import {RouterProvider} from "react-router-dom";
import Route from "./Route/Route";
import {AppProvider} from "./Context/AppContext";


 const Reactroot = ReactDOM.createRoot(document.getElementById("root"));
 Reactroot.render(
    <AppProvider>
   <RouterProvider  router={Route} /> 
    </AppProvider>
  );
