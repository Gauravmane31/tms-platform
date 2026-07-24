import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-[80vh] flex items-center justify-center bg-slate-900 text-white px-6 text-center overflow-hidden relative">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]">
        <h1 className="text-[300px] font-black">404</h1>
      </div>
      
      <div className="relative z-10 max-w-lg">
        <h2 className="text-8xl font-extrabold text-amber-500 mb-6 drop-shadow-lg">404</h2>
        <h3 className="text-3xl font-bold mb-4">Page Not Found</h3>
        <p className="text-slate-400 text-lg mb-10 leading-relaxed">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        
        <Link 
          to="/" 
          className="inline-block bg-amber-500 text-slate-900 font-bold py-4 px-10 rounded-full hover:bg-amber-400 hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all transform hover:-translate-y-1"
        >
          Return to Hub
        </Link>
      </div>
    </motion.div>
  );
}
