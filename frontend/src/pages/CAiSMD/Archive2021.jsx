import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, Archive } from 'lucide-react';

export default function Archive2021() {
  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      {/* Hero Section */}
      <div className="bg-slate-900 py-16 px-6 text-center border-b-[8px] border-emerald-600">
        <div className="flex justify-center mb-4 text-emerald-600 opacity-50">
            <Archive size={48} />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-amber-500 mb-4">CAiSMD 2021 Archive</h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          The inaugural digital-first CAiSMD convention.
        </p>
      </div>

      <div className="py-20 px-6 sm:px-12 bg-slate-50 min-h-[60vh]">
        <div className="max-w-4xl mx-auto">
           <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
               <h2 className="text-2xl font-bold text-slate-800 mb-6">Convention Overview (2021)</h2>
               <p className="text-slate-600 mb-6 leading-relaxed">
                   The 2021 edition was special as we navigated the challenges of a purely virtual convention. It laid the foundation for the hybrid models we use today.
               </p>
               
               <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100 flex flex-col justify-center items-center text-center mt-8">
                   <h3 className="font-bold text-amber-800 text-xl mb-2">Theme</h3>
                   <p className="text-amber-700 italic">"Innovating Through the Screen: Science in the Virtual Era"</p>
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
