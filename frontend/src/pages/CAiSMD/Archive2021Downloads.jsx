import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { DownloadCloud, Presentation } from 'lucide-react';

import medemaKl from '../../assets/2021Downloadable/CAiSMD-KL02.pdf';
import djoumbouOp from '../../assets/2021Downloadable/CAiSMD-OP03.pdf';
import sorokinaOp from '../../assets/2021Downloadable/CAiSMD-OP04.pdf';
import medemaOp from '../../assets/2021Downloadable/CAiSMD-OP06.pdf';
import duranOp from '../../assets/2021Downloadable/CAiSMD-OP07.pdf';
import chavezOp from '../../assets/2021Downloadable/CAiSMD-OP08.pdf';
import valliOp from '../../assets/2021Downloadable/CAiSMD-OP10.pdf';
import sorokinaHs from '../../assets/2021Downloadable/CAiSMD-HS01.pdf';
import hooftHs from '../../assets/2021Downloadable/CAiSMD-HS05.pdf';

export default function Archive2021Downloads() {
  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      {/* Hero Section */}
      <div className="bg-slate-900 py-20 px-6 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-black mb-4 text-emerald-400">CAiSMD 2021 Downloads</h1>
        <p className="text-slate-300 text-lg max-w-2xl mx-auto">
          Here you can download various documents related to the workshop
        </p>
      </div>

      <div className="py-20 px-6 sm:px-12 bg-slate-50 min-h-screen">
        <div className="max-w-4xl mx-auto space-y-16">
            
           <section className="bg-white p-10 rounded-[2rem] shadow-sm border border-slate-100 text-center">
             <h2 className="text-2xl font-black text-slate-800 mb-6">Workshop book of abstracts</h2>
             <a href="#" className="inline-flex items-center gap-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-bold px-8 py-4 rounded-xl transition-colors">
               <DownloadCloud size={24} className="text-emerald-600" />
               Download complete list of speakers and their abstracts
             </a>
           </section>

           <section className="space-y-10">
             <div className="text-center">
                <h2 className="text-3xl font-black text-slate-800 border-b-4 border-emerald-500 pb-4 inline-block">Slides of the speakers</h2>
             </div>
             
             <div>
               <h3 className="text-xl font-bold text-amber-600 mb-6 flex items-center gap-3"><Presentation size={24}/> Keynote Lectures</h3>
               <div className="space-y-4">
                 {[
                   { author: "M. Medema", topic: `"Computational Omics of Plant and Microbial Biosynthetic Diversity: From Natural Product Discovery to Microbiome Ecology"`, url: medemaKl },
                 ].map((slide, idx) => (
                   <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4 hover:border-amber-200 transition-colors">
                     <a href={slide.url || "#"} target="_blank" rel="noreferrer" download className="text-blue-600 font-bold underline mt-1 whitespace-nowrap">Slides</a>
                     <p className="text-slate-600">for the topic {slide.topic} <strong>({slide.author})</strong></p>
                   </div>
                 ))}
               </div>
             </div>

             <div className="pt-8">
               <h3 className="text-xl font-bold text-blue-600 mb-6 flex items-center gap-3"><Presentation size={24}/> Oral Presentations</h3>
               <div className="space-y-4">
                 {[
                   { author: "Y. Djoumbou", topic: `"Artificial Intelligence /Machine Learning for Secondary Metabolite Prediction"`, url: djoumbouOp },
                   { author: "M. Sorokina", topic: `"Challenges in Building NoSQL Databases for Natural Products Research"`, url: sorokinaOp },
                   { author: "M. Medema", topic: `"Computational Omics of Plant and Microbial Biosynthetic Diversity: From Natural Product Discovery to Microbiome Ecology"`, url: medemaOp },
                   { author: "M. Duran-Frigola", topic: `"Data-driven Prediction of Bioactivity Profiles for Uncharacterized Natural Compounds"`, url: duranOp },
                   { author: "Ana L. Chávez-Hernández and J.L. Medina-Franco", topic: `"Fragment Library of Natural Products and Compound Databases for Drug Discovery"`, url: chavezOp },
                   { author: "M. Valli and V. da Silva Bolzani", topic: `"Natural Products Database from Brazilian Biodiversity, a Powerful Tool for Science, Technology and Innovation"`, url: valliOp },
                   { author: "V.C. Osamor", topic: `"OsamorSoft: A Tool for Clustering Genomic Data"`, url: null },
                 ].map((slide, idx) => (
                   <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4 hover:border-blue-200 transition-colors">
                     <a href={slide.url || "#"} target="_blank" rel="noreferrer" download className="text-blue-600 font-bold underline mt-1 whitespace-nowrap">Slides</a>
                     <p className="text-slate-600">for the topic {slide.topic} <strong>({slide.author})</strong></p>
                   </div>
                 ))}
               </div>
             </div>

             <div className="pt-8">
               <h3 className="text-xl font-bold text-emerald-600 mb-6 flex items-center gap-3"><Presentation size={24}/> Hands-on sessions</h3>
               <div className="space-y-4">
                 {[
                   { author: "M. Sorokina and C. Steinbeck", topic: `"Cheminformatics for Natural Products with the CDK"`, url: sorokinaHs },
                   { author: "J. van der Hooft", topic: `"Mining the Plant Specialized Metabolome with Mass Spectrometry: Library Matching and Molecular Networking with GNPS"`, url: hooftHs },
                 ].map((slide, idx) => (
                   <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start gap-4 hover:border-emerald-200 transition-colors">
                     <a href={slide.url || "#"} target="_blank" rel="noreferrer" download className="text-blue-600 font-bold underline mt-1 whitespace-nowrap">Slides</a>
                     <p className="text-slate-600">for the topic {slide.topic} <strong>({slide.author})</strong></p>
                   </div>
                 ))}
               </div>
             </div>
           </section>

            <div className="mt-16 pt-8 border-t border-slate-200 text-center space-x-6">
               <Link to="/caismd/caismd2021" className="text-slate-600 font-bold hover:text-emerald-600 transition-colors">← Back to 2021 Overview</Link>
               <Link to="/caismd" className="text-slate-600 font-bold hover:text-amber-600 transition-colors">Current CAiSMD Hub</Link>
           </div>
        </div>
      </div>
    </motion.div>
  );
}
