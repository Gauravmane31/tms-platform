import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import api from '../../api/client';

export default function CAiSMDSpeakers() {
  const [speakerCategories, setSpeakerCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchSpeakers = async () => {
      try {
        const response = await api.get('/speakers/');
        const speakers = response.data; // assuming unpaginated or data is the list
        const results = speakers.results || speakers; // if paginated fallback
        
        // Group speakers by category
        const grouped = results.reduce((acc, speaker) => {
          let group = acc.find(g => g.category === speaker.category);
          if (!group) {
            group = { category: speaker.category, speakers: [] };
            acc.push(group);
          }
          group.speakers.push(speaker);
          return acc;
        }, []);

        // Define desired display order for categories
        const order = [
          'Keynote Lectures',
          'Oral Presentation',
          'Young Investigator',
          'Round Table Discussion',
          'Hands-On Presenter'
        ];
        grouped.sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category));
        
        setSpeakerCategories(grouped);
      } catch (err) {
        setError('Failed to load speakers. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    fetchSpeakers();
  }, []);

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      {/* Hero Section */}
      <div className="bg-slate-900 py-16 px-6 text-center relative overflow-hidden">
        <h1 className="text-4xl md:text-6xl font-black text-white drop-shadow-md mb-4 relative z-10">Meet The Speakers</h1>
        <p className="text-slate-300 text-lg max-w-2xl mx-auto relative z-10 font-medium">
          Visionaries, academics, and industry leaders commanding the podium for CAiSMD 2024.
        </p>
      </div>

      <div className="py-20 px-6 sm:px-12 bg-slate-50 min-h-[60vh]">
        <div className="max-w-5xl mx-auto space-y-20">
           {loading ? (
             <div className="text-center py-20">
               <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900 mx-auto"></div>
               <p className="mt-4 text-slate-500 font-medium">Loading speakers...</p>
             </div>
           ) : error ? (
             <div className="text-center py-20 text-red-500 font-bold bg-red-50 rounded-2xl">{error}</div>
           ) : speakerCategories.length === 0 ? (
             <div className="text-center py-20 text-slate-500 font-medium bg-white border border-slate-200 rounded-2xl shadow-sm">
               New speakers will be published shortly.
             </div>
           ) : (
             speakerCategories.map((categoryGroup, cIdx) => (
               <section key={cIdx}>
                 <h2 className="text-2xl font-bold bg-blue-100/50 text-blue-900 py-3 px-6 rounded-t-2xl border border-blue-200 border-b-0 uppercase tracking-widest text-sm">
                   — {categoryGroup.category}
                 </h2>
                 <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 bg-white p-6 border border-blue-200 rounded-b-2xl shadow-sm">
                     {categoryGroup.speakers.map((speaker, sIdx) => (
                         <div key={sIdx} className="bg-slate-50 border border-slate-100 rounded-2xl p-6 text-center hover:shadow-md transition-shadow">
                             {speaker.image ? (
                               <div className="w-24 h-24 mx-auto mb-4 border-4 border-white shadow-sm rounded-full overflow-hidden">
                                 <img src={speaker.image} alt={speaker.name} className="w-full h-full object-cover" />
                               </div>
                             ) : (
                               <div className="w-24 h-24 bg-slate-300 rounded-full mx-auto mb-4 border-4 border-white shadow-sm flex items-center justify-center overflow-hidden">
                                   <span className="text-2xl font-black text-slate-500 opacity-20">{speaker.name.charAt(0)}</span>
                               </div>
                             )}
                             <h3 className="font-bold text-slate-800 text-lg leading-tight">{speaker.name}</h3>
                             {speaker.role && <p className="text-amber-600 font-semibold text-xs mt-1 uppercase tracking-wide">{speaker.role}</p>}
                             <p className="text-slate-600 text-sm mt-3 leading-relaxed border-t border-slate-200 pt-3">
                               {speaker.bio || "Profile will be out soon"}
                             </p>
                         </div>
                     ))}
                 </div>
               </section>
             ))
           )}
        </div>
      </div>
    </motion.div>
  );
}
