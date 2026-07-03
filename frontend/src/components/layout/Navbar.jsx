import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar({ onOpenModal }) {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-md shadow-sm fixed w-full top-0 z-50">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-brand-green rounded flex items-center justify-center text-white font-bold text-xl">N</div>
        <span className="text-xl font-extrabold text-gray-800 tracking-tight">NEET Support</span>
      </div>

      <div className="hidden md:flex gap-8 text-gray-600 font-medium">
        <a href="#services" className="hover:text-brand-orange transition-colors">Services</a>
        <a href="#tools" className="hover:text-brand-orange transition-colors">Predictor Tools</a>
        <a href="#testimonials" className="hover:text-brand-orange transition-colors">Success Stories</a>
      </div>

      <div className="flex items-center gap-4">
        <button onClick={onOpenModal} className="text-orange-500 font-bold hover:underline hidden sm:block">
          Talk to Expert
        </button>
        <Link
          to="/login"
          className="bg-green-600 text-white px-6 py-2.5 rounded-full font-semibold shadow-md hover:bg-emerald-700 hover:shadow-lg transition-all"
        >
          Login/Register
        </Link>
      </div>
    </nav>
  );
}