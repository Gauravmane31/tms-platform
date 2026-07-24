import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, Archive } from 'lucide-react';

export default function Archive2022() {
  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      {/* Hero Section */}
      <div className="bg-slate-900 py-16 px-6 text-center border-b-[8px] border-amber-600">
        <div className="flex justify-center mb-4 text-amber-600 opacity-50">
            <Archive size={48} />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-amber-500 mb-4">CAiSMD 2022 Archive</h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Relive the moments and explore the insights shared during the 2022 convention.
        </p>
      </div>

      <div className="py-20 px-6 sm:px-12 bg-slate-50 min-h-[60vh]">
        <div className="max-w-4xl mx-auto">
           <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
               <h2 className="text-2xl font-bold text-slate-800 mb-6">Convention Overview (2022)</h2>
               <p className="text-slate-600 mb-6 leading-relaxed">
                   The 2022 edition of CAiSMD brought together over 500 delegates focusing on the post-pandemic resilience in agricultural and technological supply chains.
               </p>
               <div className="grid md:grid-cols-2 gap-6 mt-8">
                   <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                       <h3 className="font-bold text-slate-800 mb-2 border-b-2 border-amber-500 inline-block pb-1">Key Highlights</h3>
                       <ul className="mt-4 space-y-2 text-slate-600 list-disc list-inside">
                           <li>30+ Keynote Sessions</li>
                           <li>14 Workshop Tracks</li>
                           <li>Release of EViNetCo Whitepaper</li>
                       </ul>
                   </div>
                   <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col justify-center items-center text-center">
                       <Calendar className="text-emerald-500 mb-4" size={32} />
                       <h3 className="font-bold text-slate-800">Held On</h3>
                       <p className="text-slate-600">November 12-14, 2022</p>
                   </div>
               </div>
               
               <div className="mt-10 flex gap-4 justify-center">
                   <Link to="/caismd/caismd2022/downloads" className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-6 rounded-full transition-colors shadow-lg">
                       View 2022 Downloads
                   </Link>
               </div>
           </div>
           
           <div className="mt-16 text-center">
               <Link to="/caismd" className="text-slate-600 font-bold hover:text-amber-600 transition-colors">← Back to Current CAiSMD Hub</Link>
           </div>
        </div>
      </div>
    </motion.div>
  );
}
