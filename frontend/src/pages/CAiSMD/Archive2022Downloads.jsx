import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { DownloadCloud, Presentation } from 'lucide-react';

import bookOfAbstractsPdf from '../../assets/2022Downloadable/Book_of_Abstracts_CAiSMD2022v3.pdf';
import betowPdf from '../../assets/2022Downloadable/CAiSMD 2022-Betow Jude.pdf';
import egieyehPdf from '../../assets/2022Downloadable/CAiSMD2022_Samuel_Egieyeh.pdf';
import galaxyPdf1 from '../../assets/2022Downloadable/Galaxy Basics  CAiSMD 2022.pdf';
import galaxyPdf2 from '../../assets/2022Downloadable/Galaxy Basics  CAiSMD 2022 (1).pdf';

export default function Archive2022Downloads() {
  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      {/* Hero Section */}
      <div className="bg-slate-900 py-20 px-6 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-black mb-4 text-emerald-400">2022 Archive Downloads</h1>
        <p className="text-slate-300 text-lg max-w-2xl mx-auto">
          Access historical documents and reports from our past convention.
        </p>
      </div>

      <div className="py-20 px-6 sm:px-12 bg-slate-50 min-h-screen">
        <div className="max-w-4xl mx-auto space-y-16">
            
           <section className="bg-white p-10 rounded-[2rem] shadow-sm border border-slate-100 text-center">
             <h2 className="text-2xl font-black text-slate-800 mb-6">Book of Abstracts</h2>
             <a href={bookOfAbstractsPdf} download="Book_of_Abstracts_CAiSMD2022.pdf" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-bold px-8 py-4 rounded-xl transition-colors">
               <DownloadCloud size={24} className="text-emerald-600" />
               Download Book of Abstracts
             </a>
           </section>

           <section className="space-y-10">
             <div className="text-center">
                <h2 className="text-3xl font-black text-slate-800 border-b-4 border-emerald-500 pb-4 inline-block">Slides of the Speakers</h2>
             </div>
             
             <div>
               <h3 className="text-xl font-bold text-amber-600 mb-6 flex items-center gap-3"><Presentation size={24}/> Keynote Lectures</h3>
               <div className="space-y-4">
                 {[
                   { author: "Ö. T. Bishop", topic: `"Allosteric modulator identification from South African Natural Compounds Database (SANCDB) against SARS-CoV-2 Mpro protein in the presence of its evolutionary mutations"`, url: null },
                 ].map((slide, idx) => (
                   <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4 hover:border-amber-200 transition-colors">
                     <a href={slide.url || "#"} target="_blank" rel="noreferrer" className="text-blue-600 font-bold underline mt-1 whitespace-nowrap">Slides</a>
                     <p className="text-slate-600">for the topic {slide.topic} <strong>({slide.author})</strong></p>
                   </div>
                 ))}
               </div>
             </div>

             <div className="pt-8">
               <h3 className="text-xl font-bold text-blue-600 mb-6 flex items-center gap-3"><Presentation size={24}/> Oral Presenters</h3>
               <div className="space-y-4">
                 {[
                   { author: "J. Betow", topic: `"Schweinfurthins and other Secondary Metabolites from Macaranga Occidentalis (Euphorbiaceae) and Evaluation of Possible Anticancer Activity"`, url: betowPdf },
                   { author: "K. K. Telukunta", topic: `"Galaxy Framework Exordium"`, url: galaxyPdf1 },
                   { author: "M. A. Chama", topic: `"In silico and In vitro Studies of the Cytotoxicity and the Mode of Action of Dichapetalins A and M"`, url: null },
                   { author: "M. Duran-Frigola", topic: `"Ersilia, a hub of AI/ML tools for antimicrobial drug discovery and global health"`, url: null },
                   { author: "M. Farid", topic: `"Trigonelline as a promising compound for the treatment of Alzheimer's disease"`, url: null },
                   { author: "S. A. Egieyeh", topic: `"Molecular Insight into the Interaction between the Spike Protein of the Wildtype, Delta and Omicron SARS-CoV-2 and the Human Angiotensin Converting Enzyme 2 (hACE2): Potential for the Design of Fusion Inhibitors"`, url: egieyehPdf },
                 ].map((slide, idx) => (
                   <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4 hover:border-blue-200 transition-colors">
                     <a href={slide.url || "#"} target="_blank" rel="noreferrer" className="text-blue-600 font-bold underline mt-1 whitespace-nowrap">Slides</a>
                     <p className="text-slate-600">for the topic {slide.topic} <strong>({slide.author})</strong></p>
                   </div>
                 ))}
               </div>
             </div>

             <div className="pt-8">
               <h3 className="text-xl font-bold text-emerald-600 mb-6 flex items-center gap-3"><Presentation size={24}/> Hands-on Presenters</h3>
               <div className="space-y-4">
                 {[
                   { author: "A. Tanya, D. Joshi", topic: `"Visualization of RNA-Seq with Galaxy framework"`, url: galaxyPdf2 },
                 ].map((slide, idx) => (
                   <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4 hover:border-emerald-200 transition-colors">
                     <a href={slide.url || "#"} target="_blank" rel="noreferrer" className="text-blue-600 font-bold underline mt-1 whitespace-nowrap">Slides</a>
                     <p className="text-slate-600">for the topic {slide.topic} <strong>({slide.author})</strong></p>
                   </div>
                 ))}
               </div>
             </div>
           </section>

            <div className="mt-16 pt-8 border-t border-slate-200 text-center space-x-6">
               <Link to="/caismd/caismd2022" className="text-slate-600 font-bold hover:text-emerald-600 transition-colors">← Back to 2022 Overview</Link>
               <Link to="/caismd" className="text-slate-600 font-bold hover:text-amber-600 transition-colors">Current CAiSMD Hub</Link>
           </div>
        </div>
      </div>
    </motion.div>
  );
}
