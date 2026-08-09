import React from 'react';
import { motion } from 'framer-motion';

import fideleImg from '../../assets/Organizers/FideleNtie-Kang.png';
import juttaImg from '../../assets/Organizers/JuttaLudwig-Muller.png';

export default function CAiSMDOrganizers() {
  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <div className="bg-slate-900 py-20 px-6 text-center border-b-4 border-amber-500">
        <h1 className="text-5xl font-black text-white mb-4">Organizers</h1>
        <p className="text-amber-500 font-bold uppercase tracking-widest">Venue: University of Buea Center for Drug Discovery</p>
      </div>

      <div className="py-20 px-6 sm:px-12 bg-slate-50 min-h-screen">
        <div className="max-w-4xl mx-auto space-y-20">
          
          <div className="text-center space-y-6 bg-white p-10 rounded-3xl shadow-sm border border-slate-100">
             <h2 className="text-2xl font-black text-slate-800">Fidele Ntie-Kang</h2>
             <p className="text-amber-600 font-bold uppercase tracking-wider text-sm">Workshop Organizer</p>
             <div className="w-48 h-48 bg-slate-100 rounded-full mx-auto border-[6px] border-slate-50 flex items-center justify-center relative overflow-hidden shadow-md">
                <img src={fideleImg} alt="Fidele Ntie-Kang" className="w-full h-full object-cover" />
             </div>
             <p className="text-slate-600 leading-relaxed text-justify mt-6">
                Fidele Ntie-Kang is one of the organizers of the online workshop "Computational Applications in Secondary Metabolite Discovery (CAiSMD)". He currently heads the Molecular Simulations Laboratory, Chemistry Department, University of Buea (Cameroon). His Ph.D. was based on molecular modeling of anti-tubercular drug targets to design novel inhibitors... A major contribution of his research team has been the development of the African natural products database.
             </p>
          </div>

          <div className="text-center space-y-6 bg-white p-10 rounded-3xl shadow-sm border border-slate-100">
             <h2 className="text-2xl font-black text-slate-800">Jutta Ludwig-Müller</h2>
             <p className="text-amber-600 font-bold uppercase tracking-wider text-sm">Professor & Workshop Organizer</p>
             <div className="w-48 h-48 bg-slate-100 rounded-full mx-auto border-[6px] border-slate-50 flex items-center justify-center relative overflow-hidden shadow-md">
                <img src={juttaImg} alt="Jutta Ludwig-Müller" className="w-full h-full object-cover" />
             </div>
             <p className="text-slate-600 leading-relaxed text-justify mt-6">
                Prof. Jutta Ludwig-Müller is one of the organizers of CAiSMD. From 1999, she has been a Professor of Plant Physiology at the Technical University Dresden (Germany). Her research focuses on mechanisms leading to plant-pathogen interactions... She is also interested in the roles of auxins and glucosinolates during plant development.
             </p>
          </div>

          <div className="py-10 border-t border-slate-200 flex flex-col items-center text-center mt-12">
             <h2 className="text-2xl font-bold text-slate-800 mb-8 border-b-4 border-amber-500 pb-2 inline-block">Conference website</h2>
             <div className="bg-white p-12 rounded-[3rem] shadow-xl border-2 border-slate-100 max-w-lg w-full">
                <div className="w-40 h-40 mx-auto rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center shadow-md mb-6">
                  <span className="font-display font-black text-white text-5xl">BY</span>
                </div>
                <h3 className="text-2xl font-black text-blue-900 mb-2">TMS Foundation</h3>
                <p className="text-sm text-slate-500 uppercase font-bold tracking-widest mb-6">bharatyuva.org | indiayouth.info</p>
                <p className="text-slate-600 max-w-md mx-auto text-sm leading-relaxed">
                  The primary objective of the TMS Foundation is to foster research endeavors within Bharat. A steadfast supporter of the CAiSMD initiative since its establishment in 2021.
                </p>
             </div>
          </div>

        </div>
      </div>
    </motion.div>
  );
}
