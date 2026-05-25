import React from 'react'
import { Link } from 'react-router-dom';
import { MovieContext } from '../context/MovieProvider';
import { useContext } from "react";


const Footer = () => {
  const {scrollToTop} = useContext(MovieContext);

  return (
    <div className="py-3 px-4  items-center justify-between bg-gradient-to-b from-slate-900/90 to-black">
        <div className="flex items-center ">       
            <h1 className="text-[40px] uppercase font-bold text-red-700 ml-4">Welcome to</h1>
        </div>
        <div className='py-3 px-4 flex items-center decoration-solid'>
            <h1 className="text-[20px] uppercase text-white ml-1 hover:scale-105 transition-tranform duration-100 linear"><a href="#"  onClick={scrollToTop}>FAQ</a></h1>
            <h1 className="text-[20px] uppercase text-white ml-20 hover:scale-105 transition-tranform duration-100 linear"><Link to="/"  onClick={scrollToTop}>Help center</Link></h1>
            <h1 className="text-[20px] uppercase text-white ml-20 hover:scale-105 transition-tranform duration-100 linear"><Link to="/privacy"  onClick={scrollToTop}>Privacy</Link></h1>
            <h1 className="text-[20px] uppercase text-white ml-20 hover:scale-105 transition-tranform duration-100 linear"><Link to="/contact"  onClick={scrollToTop}>Contact us</Link></h1>
        </div>
        <div className="flex items-center justify-end">       
            <h1 className="text-[16px] uppercase font-bold text-white ml-4">Trailer-Film VietNam</h1>
        </div>
</div>
  )
}

export default Footer