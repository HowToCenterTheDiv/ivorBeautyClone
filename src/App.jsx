import { useState } from 'react'
import './App.css'
import Home from './pages/home.jsx'
import Adbar from './components/Adbar.jsx'
import Navbar from './components/navbar.jsx'
import Card from './components/Card.jsx'
import { data } from "./data/data.js"
import RunningLine from './components/RunningLine.jsx'
function App() {
       

  return (

         
    <>
       <div className="bg-[url('./assets/bgImage.png')] bg-cover bg-center min-h-screen">
      <Adbar />
      <Navbar />
      </div>
      {/* card need two images model and prodct price name property */}
      
      <div className="grid grid-cols-3 gap-y-15 ml-20 my-30">
        <span className='text-5xl items-end absolute translate-y-[-50px] text-[#fefefe] font-serif'>Explore Style</span>

        {
          data.map((obj) => (
            <Card
              key={obj.id}
              product_name={obj.product_name}
              price={obj.price}
              productImage={obj.imagefront}
              modelImage={obj.imagehover}
            />
          ))}
  

      </div>

      <RunningLine textArray={["Text 1", "Text 2", "Text 3"]} speed={100} />
    </>
  );
}


export default App
