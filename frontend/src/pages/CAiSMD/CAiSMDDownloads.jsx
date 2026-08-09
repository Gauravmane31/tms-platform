import React from 'react';
import { motion } from 'framer-motion';
import { DownloadCloud, Presentation } from 'lucide-react';

import bookOfAbstractsUrl from '../../assets/Downloadables/Book_of_Abstracts_CAiSMD2024-v3.pdf';
import janezKoncUrl from '../../assets/Downloadables/CAISMD-WORKSHOP-HS02-JANEZ-KONC-FINAL.pdf';
import hannahUrl from '../../assets/Downloadables/CAiSMD_2024-2YI01-Hannah Augustijn.pptx';
import evgeniiUrl from '../../assets/Downloadables/BitterMasS CAiSMD2024YI02-Evgenii Ziaikin.pptx';
import loickUrl from '../../assets/Downloadables/Presentation YI03-Dr Loick P. Kojom Foko_CAiSMD2024.pptx';
import davidUrl from '../../assets/Downloadables/KITHEKA_S SLIDES YI10-David kitheka.pptx';
import samphelixUrl from '../../assets/Downloadables/TMS PRESENT YI11-Samphelix O. Obende.pptx';

export default function CAiSMDDownloads() {
  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <div className="bg-slate-900 py-20 px-6 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-black mb-4">Downloads</h1>
      </div>
      
      <div className="py-20 px-6 sm:px-12 bg-slate-50 min-h-screen">
        <div className="max-w-4xl mx-auto space-y-16">
           
           <section className="bg-white p-10 rounded-[2rem] shadow-sm border border-slate-100 text-center">
             <h2 className="text-2xl font-black text-slate-800 mb-6">Book of Abstracts</h2>
             <a href={bookOfAbstractsUrl} download="Book_of_Abstracts_CAiSMD2024.pdf" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-8 py-4 rounded-xl transition-colors">
               <DownloadCloud size={24} className="text-blue-600" />
               Download Book of Abstracts
             </a>
           </section>

           <section className="space-y-10">
             <h2 className="text-3xl font-black text-slate-800 border-b-4 border-amber-500 pb-4 inline-block">Slides of the Speakers</h2>
             
             <div>
               <h3 className="text-xl font-bold text-amber-600 mb-6 flex items-center gap-3"><Presentation size={24}/> Young Investigator Presenters</h3>
               <div className="space-y-4">
                 {[
                   { author: "Hannah Augustijn", topic: `"Transcription factor binding site detection for regulatory and functional predictions of biosynthetic gene clusters"`, url: hannahUrl },
                   { author: "Evgenii Ziaikin", topic: `"BitterMasS: predicting bitterness from mass spectra"`, url: evgeniiUrl },
                   { author: "Dr.Loick P. KOJOM FOKO", topic: `"Bio-inspired synthesis, characterization and biomedical applications of optimized silver nanoparticles functionalized with Ceiba pentandra (L.) Gaertn. (Kapok tree)"`, url: loickUrl },
                   { author: "Kitheka David Mwasya", topic: `"Can AI revolutionize natural product research? The Genus Vernonia Compounds as a case study"`, url: davidUrl },
                   { author: "Samphelix O. Obende", topic: `"In silico analysis of ADME/Tox profile of compounds from Croton species."`, url: samphelixUrl },
                 ].map((slide, idx) => (
                   <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4 hover:border-amber-200 transition-colors">
                     <a href={slide.url || "#"} download target="_blank" rel="noreferrer" className="text-blue-600 font-bold underline mt-1 whitespace-nowrap">Slides</a>
                     <p className="text-slate-600">for the topic {slide.topic} <strong>({slide.author})</strong></p>
                   </div>
                 ))}
               </div>
             </div>

             <div className="pt-8">
               <h3 className="text-xl font-bold text-blue-800 mb-6 flex items-center gap-3"><Presentation size={24}/> Hands-on Presenters</h3>
               <div className="space-y-4">
                 <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4 hover:border-blue-200 transition-colors">
                   <a href={janezKoncUrl} download="Janez_Konc_Slides.pdf" target="_blank" rel="noreferrer" className="text-blue-600 font-bold underline mt-1 whitespace-nowrap">Slides</a>
                   <p className="text-slate-600">for the topic "ProBiS for drug development" <strong>(Janez Konc)</strong></p>
                 </div>
               </div>
             </div>

           </section>
        </div>
      </div>
    </motion.div>
  );
}
