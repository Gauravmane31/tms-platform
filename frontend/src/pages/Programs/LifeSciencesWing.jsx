import React from 'react';
import { motion } from 'framer-motion';
import { Dna, TestTube, Microscope, HeartPulse, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function LifeSciencesWing() {
  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      {/* Hero Section */}
      <div className="bg-slate-900 text-white py-24 px-6 sm:px-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-24 opacity-10 rotate-12">
           <Dna size={400} />
        </div>
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-2/3">
                <span className="inline-block py-1 px-3 rounded-full bg-amber-500/20 text-amber-500 font-bold mb-4 tracking-wider uppercase text-sm border border-amber-500/30">BharatYuva Initiative</span>
                <h1 className="text-4xl md:text-6xl font-extrabold text-amber-500 mb-6 drop-shadow-md">Life Sciences Wing</h1>
                <p className="text-xl max-w-2xl text-slate-300 leading-relaxed">
                  In this category, we take tasks related to subjects of life sciences. Whoever is coming up with a new topic is expected to lead it consistently, building robust platforms for the community.
                </p>
            </div>
            <div className="md:w-1/3 flex justify-center">
                <div className="bg-white/10 backdrop-blur-md p-8 rounded-full border border-white/20 shadow-2xl">
                    <Microscope size={120} className="text-emerald-400 drop-shadow-lg" />
                </div>
            </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="py-24 px-6 sm:px-12 bg-slate-50 text-slate-800">
        <div className="max-w-6xl mx-auto space-y-24">
          
          <section className="grid lg:grid-cols-2 gap-16 items-center">
             <div>
                 <h2 className="text-3xl font-bold border-l-4 border-amber-500 pl-4 mb-6">UseGalaxy@TMS</h2>
                 <div className="space-y-4 text-lg leading-relaxed text-slate-600">
                    <p>
                      Galaxy is an open, web-based platform for accessible, reproducible, and transparent computational research. UseGalaxy servers implement a common core set of tools and reference genomes open to anyone. They serve as excellent places to get started with Galaxy and to share results.
                    </p>
                    <p>
                      These servers have shown immense potential globally. The concept of everyone contributing to research and development in data science is an exemplary model for Bharat. This philosophy exactly coincides with the way TMS works—with open collaboration.
                    </p>
                    <p>
                      To realize the UseGalaxy server in India, robust community presence forms the backbone. For this purpose, TMS has taken up the task of promoting Galaxy and gathering the community.
                    </p>
                 </div>
                 <a href="https://www.galaxyproject.org" target="_blank" rel="noreferrer" className="inline-flex items-center mt-6 text-emerald-600 font-bold hover:underline">
                    Explore Galaxy Project <TestTube size={18} className="ml-2" />
                 </a>
             </div>
             <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
                 <div className="aspect-video bg-slate-800 rounded-xl flex items-center justify-center relative overflow-hidden group">
                     {/* Placeholder for video or screenshot */}
                     <div className="absolute inset-0 bg-blue-500/10"></div>
                     <HeartPulse size={64} className="text-amber-500 opacity-50 group-hover:scale-110 transition-transform" />
                 </div>
                 <div className="mt-6 text-center">
                   <p className="text-slate-500 font-medium">On 15th August we hosted two sessions about Galaxy and its application in life science research.</p>
                 </div>
             </div>
          </section>

          <section className="bg-slate-900 rounded-[2.5rem] p-10 md:p-16 text-white shadow-2xl relative overflow-hidden">
             <div className="absolute -top-10 -right-10 opacity-10">
                <ShieldAlert size={300} />
             </div>
             <div className="relative z-10 max-w-3xl">
                 <h3 className="text-3xl md:text-4xl font-extrabold text-amber-500 mb-6">COVID-19 Response</h3>
                 <p className="text-slate-300 text-lg leading-relaxed mb-6">
                   The COVID-19 pandemic has demonstrated the intertwined nature of our world—that no one is safe until everyone is safe. This pandemic had adverse effects on economic stability worldwide.
                 </p>
                 <p className="text-slate-300 text-lg leading-relaxed">
                   Though fatality is low, one of the main reasons for issues is the lack of unerring information. We want to extend our support in achieving precise biological and safety data as a step towards community resilience.
                 </p>
             </div>
          </section>

        </div>
      </div>
    </motion.div>
  );
}
