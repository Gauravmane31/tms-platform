import React from 'react';
import { motion } from 'framer-motion';

export default function CAiSMDContact() {
  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <div className="bg-slate-900 py-16 px-6 text-center border-b-4 border-amber-500">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-2">Contact Organizers</h1>
        <p className="text-amber-500 font-bold uppercase tracking-widest text-sm">Venue: University of Buea Center for Drug Discovery</p>
      </div>

      <div className="py-24 px-6 sm:px-12 bg-slate-50 min-h-[60vh]">
        <div className="max-w-2xl mx-auto bg-white p-10 rounded-[2rem] shadow-xl border border-slate-100">
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Email address <span className="text-red-500">*</span></label>
              <input type="email" className="w-full border border-slate-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 bg-slate-50" />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Full Name <span className="text-red-500">*</span></label>
              <input type="text" className="w-full border border-slate-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 bg-slate-50" />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Feedback/Questions</label>
              <textarea rows="5" className="w-full border border-slate-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 bg-slate-50"></textarea>
            </div>

            <button type="submit" onClick={(e)=>e.preventDefault()} className="bg-blue-600 text-white font-bold px-10 py-4 rounded-xl shadow-md hover:bg-blue-500 transition-colors w-full md:w-auto">
              Submit
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
}
