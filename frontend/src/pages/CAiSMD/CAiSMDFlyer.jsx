import React from 'react';
import { motion } from 'framer-motion';

export default function CAiSMDFlyer() {
  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <div className="bg-slate-900 py-16 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-amber-500 mb-4">CAiSMD Flyer</h1>
      </div>
      <div className="py-20 px-6 sm:px-12 bg-slate-50 min-h-[50vh] flex justify-center items-center">
        <p className="text-slate-500 text-lg">Flyer content will go here.</p>
      </div>
    </motion.div>
  );
}
