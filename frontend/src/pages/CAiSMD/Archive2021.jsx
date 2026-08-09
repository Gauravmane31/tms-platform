import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Archive } from 'lucide-react';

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
          FREE ONLINE WORKSHOP ON SECONDARY METABOLITE DISCOVERY<br/>(08-10 March 2021)
        </p>
      </div>

      <div className="py-20 px-6 sm:px-12 bg-slate-50 min-h-[60vh]">
        <div className="max-w-4xl mx-auto space-y-12">
           
           <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-slate-100 space-y-8">
               
               <div className="text-center border-b border-slate-100 pb-8 mb-8">
                 <h2 className="text-2xl font-bold text-slate-800 mb-2">Theme: <span className="font-normal text-xl">Computational Applications in Secondary Metabolite Discovery (CAiSMD)</span></h2>
                 <p className="text-amber-600 font-bold mt-4 uppercase tracking-widest text-sm">All the workshop related links you will find under CAiSMD menu</p>
               </div>

               <section>
                 <h3 className="font-bold text-slate-800 text-xl mb-3">What to expect</h3>
                 <p className="text-slate-600 leading-relaxed text-justify">
                   In 3 days, the participants of this online workshop will take a survey of modern computer-based approaches for exploring natural products (or secondary metabolites) discovery in the omic age. Selected experts will give keynote lectures, hands on sessions, round table discussions, and oral presentations. Selected applicants (mostly early career scientists and students) will be invited to give oral presentations (15 minutes) and present posters in the form of (5 minutes) flash presentations.
                 </p>
               </section>

               <section>
                 <h3 className="font-bold text-slate-800 text-xl mb-3">Audience</h3>
                 <p className="text-slate-600 leading-relaxed text-justify">
                   MSc and PhD students, postdocs and early career researchers interested in bioinformatics, chemoinformatics, natural products chemistry, computational drug design, genomic analysis, with applications in drug discovery.
                 </p>
               </section>

               <section>
                 <h3 className="font-bold text-slate-800 text-xl mb-3">Registration</h3>
                 <p className="text-slate-600 leading-relaxed text-justify">
                   Participants should fill out the following <strong>Registration form</strong>. Those who plan to do a presentation during the workshop should upload an abstract or poster accordingly using the prescribed <strong>abstract template</strong>. All applications for participation must be received by the deadline on <strong>05 March 2021</strong> by midnight CET.
                 </p>
               </section>

               <section>
                 <h3 className="font-bold text-slate-800 text-xl mb-3">Deadlines</h3>
                 <ul className="list-disc pl-6 text-slate-600 leading-relaxed space-y-2">
                   <li>Abstract for oral presentations (keynotes, standard oral presentations and flash presentations) must be received by midnight on <strong>24 February 2021</strong> CET.</li>
                   <li>The final program of the workshop will be published by <strong>05 March 2021</strong>.</li>
                 </ul>
               </section>

               <section>
                 <h3 className="font-bold text-slate-800 text-xl mb-3">Keynote presentations/Round table discussions</h3>
                 <p className="text-slate-600 leading-relaxed text-justify">
                   Selected experts will be directly invited by the organisers. Keynote lectures and round table discussions will last from 30 to 60 minutes.
                 </p>
               </section>

               <section>
                 <h3 className="font-bold text-slate-800 text-xl mb-3">Hands on sessions</h3>
                 <p className="text-slate-600 leading-relaxed text-justify">
                   Selected experts will be directly invited by the organisers to give lectures and practical sessions on specific software tools for web servers. Each session will last for 90 minutes.
                 </p>
               </section>

               <section>
                 <h3 className="font-bold text-slate-800 text-xl mb-3">Oral presentations</h3>
                 <p className="text-slate-600 leading-relaxed text-justify">
                   This will last up to 15 minutes each and will be selected among applicants who submit an abstract using the provided template by the deadline of <strong>24 February 2021</strong> by midnight (CET).
                 </p>
               </section>

               <section>
                 <h3 className="font-bold text-slate-800 text-xl mb-3">Poster/flash presentations</h3>
                 <p className="text-slate-600 leading-relaxed text-justify">
                   Selected posters from MSc and PhD students will be presented in 5 min flash presentations. All submissions will be received by the expected deadline (<strong>24 February 2021</strong> CET by midnight). Keynote presentations, round table discussions and hands on sessions are upon invitation by the workshop organizers. Presentations not accepted as standard (15 minutes) oral presentations will automatically be assigned as flash presentations or rejected.
                 </p>
               </section>

               <section>
                 <h3 className="font-bold text-slate-800 text-xl mb-3">Lecture options and web platform</h3>
                 <p className="text-slate-600 leading-relaxed text-justify">
                   All lecture slides will be uploaded by presenters <strong>24 hours</strong> before the workshop and will be available for download by the workshop participants.
                 </p>
               </section>

               <section>
                 <h3 className="font-bold text-slate-800 text-xl mb-3">Certificate of Participation</h3>
                 <p className="text-slate-600 leading-relaxed text-justify">
                   Participants who attend at least 60% of all lectures and take part in an online post-workshop survey will receive a signed certificate of participation.
                 </p>
               </section>

               <div className="grid md:grid-cols-2 gap-6 pt-8 border-t border-slate-100">
                 <section>
                   <h3 className="font-bold text-slate-800 text-xl mb-2">Cost of participation</h3>
                   <p className="text-slate-600 leading-relaxed">Free of charge</p>
                 </section>
                 
                 <section>
                   <h3 className="font-bold text-slate-800 text-xl mb-2">Language of workshop</h3>
                   <p className="text-slate-600 leading-relaxed">English</p>
                 </section>
               </div>
               
               <div className="mt-10 flex gap-4 justify-center pb-4">
                   <Link to="/caismd/caismd2021/downloads" className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-6 rounded-full transition-colors shadow-lg cursor-pointer">
                       View 2021 Downloads
                   </Link>
               </div>
               
           </div>
           
           <div className="mt-16 text-center space-x-6">
               <Link to="/caismd" className="text-slate-600 font-bold hover:text-amber-600 transition-colors">← Back to Current CAiSMD Hub</Link>
           </div>
        </div>
      </div>
    </motion.div>
  );
}
