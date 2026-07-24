import React from 'react';
import { motion } from 'framer-motion';
import { Download, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

const oldDownloads = [
  { title: "CAiSMD 2022 Post-Event Report", type: "PDF", size: "5.2 MB" },
  { title: "EViNetCo Whitepaper (2022 Edition)", type: "PDF", size: "3.1 MB" },
  { title: "Award Winners List 2022", type: "PDF", size: "1.2 MB" },
];

export default function Archive2022Downloads() {
  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      {/* Hero Section */}
      <div className="bg-slate-900 py-16 px-6 text-center border-b-[8px] border-emerald-600">
        <h1 className="text-4xl md:text-5xl font-extrabold text-amber-500 mb-4">2022 Archive Downloads</h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Access historical documents and reports from our past convention.
        </p>
      </div>

      <div className="py-20 px-6 sm:px-12 bg-slate-50 min-h-[60vh] flex flex-col items-center">
        <div className="max-w-4xl w-full mx-auto space-y-6">
            {oldDownloads.map((file, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow flex items-center justify-between group cursor-pointer opacity-80 hover:opacity-100">
                    <div className="flex items-center">
                        <div className="bg-slate-100 text-slate-500 p-4 rounded-xl mr-6">
                            <FileText size={24}/>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-slate-700">{file.title}</h3>
                            <p className="text-slate-500 text-sm mt-1">{file.type} • {file.size}</p>
                        </div>
                    </div>
                    <div>
                        <button className="text-emerald-600 bg-emerald-50 hover:bg-emerald-100 p-3 rounded-full transition-colors flex items-center">
                            <Download size={20} className="mr-0 md:mr-2" />
                            <span className="hidden md:inline font-bold">Download</span>
                        </button>
                    </div>
                </div>
            ))}
            
            <div className="mt-16 text-center space-x-6">
               <Link to="/caismd/caismd2022" className="text-slate-600 font-bold hover:text-amber-600 transition-colors">← Back to 2022 Overview</Link>
               <Link to="/caismd" className="text-slate-600 font-bold hover:text-amber-600 transition-colors">Current CAiSMD Hub</Link>
           </div>
        </div>
      </div>
    </motion.div>
  );
}
