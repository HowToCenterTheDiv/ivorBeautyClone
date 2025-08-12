import React from "react";

import bag from "../assets/bag.svg";
import search from "../assets/search.svg";
import user from "../assets/user.svg";
import logo from "../assets/logo.png";

export default function Navbar() {
    return (
     
        <nav className="fixed top-8 left-0 w-full bg-none flex gap-6 justify-between items-center text-white ">
          
            <div className="left">
                <img src={logo} alt="" className="ivorLogo w-[250px] h-auto" />
            </div>

            <div className="center">
                <ul className="flex gap-6">
                    <li clas><a href="/collection">Collection</a></li>
                    <li><a href="/learn-to-apply">Learn To Apply</a></li>
                    <li><a href="/help">Help</a></li>
                    <li><a href="/about-us">About Us</a></li>
                </ul>
            </div>

            <div className="right flex gap-4 justify-center items-cente mr-10">
                <a href="/trackOrder" className="mr-2">Track Your Order</a>
                <img src={search} alt="" className="search w-[25px] h-auto" />
                <img src={user} alt="" className="user w-[25px] h-auto" />
                <img src={bag} alt="" className="bag w-[25px] h-auto" />
            </div>

        </nav>
  
  );
}
