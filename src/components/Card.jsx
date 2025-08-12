import React from "react";


// in a card , name , price, sticker ,modelimage , productimage ,
export default function Card({ product_name, price, productImage, modelImage }) {
  return (
    <div
      className="w-[400px] h-[520px] rounded-lg overflow-hidden relative
       z-0 bg-white drop-shadow-lg"
    >
      <div class="h-3/4 w-full group transition ">
        {/* default image */}
          <img src={productImage} alt="Product" class="w-full opacity-100 group-hover:hidden transition-opacity duration-300 ease-in-out hover:opacity-0 " />
         <img src={modelImage} alt="cardModel" class=" w-full opacity-0 hidden group-hover:block transition-opacity duration-300 ease-in-out hover:opacity-100" />


      </div>

      <div class="h-1/4 flex flex-col justify-center items-center mb-4 bg-white text-black">
        <a href="/cutie-pie" className="text-black">
          <b>{product_name}</b>
        </a>
        <span className="text-gray-600 ">Rs. {price}</span>
      </div>
    </div>
  );
}
