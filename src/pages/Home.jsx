import React from "react";
import Navbar from "../components/navbar";
import Adbar from "../components/Adbar";
import Card from "../components/Card";
export default function () {
  return (
    <>
      
       <Adbar />
        <Navbar />
      
         <div className="grid grid-cols-3 gap-y-15 mx-20 mt-10">
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
      </div>
   
    </>
  );
}
