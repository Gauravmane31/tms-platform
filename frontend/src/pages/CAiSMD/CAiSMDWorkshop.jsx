import React from 'react';
import { motion } from 'framer-motion';

export default function CAiSMDWorkshop() {
  const sections = [
    { title: "What to Expect", content: "Over the course of three days, participants in this online workshop will delve into the exploration of modern computer-based approaches for discovering natural products (or secondary metabolites) in the omic age. Esteemed experts will deliver keynote lectures, facilitate hands-on sessions, lead round table discussions, and conduct oral presentations. Early-career scientists and students will have the opportunity to deliver oral presentations lasting between 15 to 30 minutes and present posters in the form of concise flash presentations lasting 5 minutes." },
    { title: "Audience", content: "The workshop is tailored for M.Sc. and Ph.D. students, postdocs, and early-career researchers interested in bioinformatics, chemoinformatics, natural products chemistry, computational drug design, and genomic analysis, particularly within the realm of drug discovery applications." },
    { title: "Registration", content: "To join the workshop, participants are required to fill out the Registration Form. Those planning to present during the event must submit an abstract using the provided template. All applications for participation must be submitted by the deadline." },
    { title: "Keynote Presentations / Round Table Discussions", content: "Renowned experts will be directly invited by the organizers to deliver keynote lectures and lead round table discussions, which will typically last between 30 to 60 minutes." },
    { title: "Hands-on Session", content: "Selected experts will provide practical sessions on specific software tools and web servers, with each session lasting 90 minutes." },
    { title: "Oral Presentations", content: "Presentations will be allocated up to 15 minutes each and will be selected from applicants who submit an abstract using the provided template." },
    { title: "Poster/Flash Presentations", content: "M.Sc. and Ph.D. students with selected posters will present them in concise 5-minute flash presentations." },
    { title: "Certificate of Participation", content: "Attendees who participate in at least 60% of all lectures and complete an online post-workshop survey will receive a signed certificate of participation." },
    { title: "Cost of Participation", content: "Participation in the online workshop is free of charge. However, there will be a fee for onsite/in-person attendance." },
    { title: "Language & Materials", content: "Workshop will be conducted in English. Attendees will have access to a book of abstracts, lecture slides, hands-on tutorials, and a YouTube channel containing videos of lectures." }
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <div className="bg-slate-900 py-16 px-6 text-center text-white relative">
        <h1 className="text-3xl md:text-5xl font-black mb-4">FREE ONLINE WORKSHOP ON SECONDARY METABOLITE DISCOVERY</h1>
        <p className="text-xl md:text-2xl text-amber-500 font-bold mb-2">(27th-29th FEBRUARY 2024)</p>
        <p className="text-lg text-slate-300">Venue: University of Buea Center for Drug Discovery</p>
      </div>
      
      <div className="py-20 px-6 sm:px-12 bg-slate-50 min-h-screen">
        <div className="max-w-4xl mx-auto space-y-12">
          {sections.map((sec, idx) => (
            <section key={idx} className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <h2 className="text-2xl font-bold text-blue-900 mb-4">{sec.title}</h2>
              <p className="text-slate-600 leading-relaxed text-[17px]">{sec.content}</p>
            </section>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
