import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Edit3, Send } from 'lucide-react';

export default function CAiSMDSchedule() {
  const deadlines = [
    { title: "Poster Presentation Abstract Submission", date: "20-Feb-2024", desc: "Submit abstracts for poster presentations (only applicable for in-person attendance).", icon: <Send size={24} /> },
    { title: "Submission of Abstracts", date: "22-Feb-2024", desc: "Extended Deadline. Submit abstracts for keynotes, oral presentations, and hands-on sessions.", icon: <Edit3 size={24} /> },
    { title: "Registration Last Date", date: "26-Feb-2024", desc: "Deadline to register for the workshop.", icon: <Clock size={24} /> },
    { title: "Workshop Dates", date: "27-29 Feb 2024", desc: "Main hybrid workshop days.", icon: <Calendar size={24} /> }
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      {/* Hero Section */}
      <div className="bg-slate-900 py-16 px-6 text-center text-white relative">
        <h1 className="text-4xl md:text-6xl font-black mb-4">Deadlines & Schedule</h1>
        <p className="text-xl text-amber-500 font-bold mb-2">CAiSMD 2024 Tracker</p>
      </div>

      <div className="py-20 px-6 sm:px-12 bg-slate-50 min-h-screen">
        <div className="max-w-4xl mx-auto">
          <div className="relative border-l-4 border-amber-500 ml-6 md:ml-12 pl-8 space-y-16">
            {deadlines.map((item, idx) => (
              <div key={idx} className="relative">
                <div className="absolute -left-[45px] top-0 w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center text-white shadow-lg border-4 border-white">
                  {item.icon}
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                   <p className="text-amber-600 font-bold text-sm tracking-widest uppercase mb-1">{item.date}</p>
                   <h3 className="text-2xl font-black text-slate-800 mb-2">{item.title}</h3>
                   <p className="text-slate-600 leading-relaxed text-[17px]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
