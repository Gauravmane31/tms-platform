import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Dna, Leaf, Network, ArrowRight } from 'lucide-react';

const programs = [
  {
    title: "Life Sciences Wing",
    path: "/our-programs/life-sciences-wing",
    icon: <Dna size={48} className="text-amber-500 mb-6" />,
    description: "Delving into molecular biology, genetics, and biotechnology. We empower students with advanced knowledge and hands-on laboratory perspectives.",
    colorClass: "border-amber-500"
  },
  {
    title: "EViNetCo Wing",
    path: "/our-programs/evinetco-wing",
    icon: <Network size={48} className="text-emerald-500 mb-6" />,
    description: "Eco-Village Networking and Cooperatives, rooted in the PURA project principles. Promoting sustainable rural infrastructure and digital empowerment.",
    colorClass: "border-emerald-500"
  },
  {
    title: "Agriculture Wing",
    path: "/our-programs/agri-wing",
    icon: <Leaf size={48} className="text-orange-500 mb-6" />,
    description: "Modernizing crop management and sustainable farming. Focusing on bridging the gap between traditional wisdom and agritech innovations.",
    colorClass: "border-orange-500"
  }
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function ProgramsOverview() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      {/* Header */}
      <div className="bg-slate-900 text-white py-24 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
        <h1 className="text-5xl md:text-6xl font-extrabold text-amber-500 mb-6 drop-shadow-md z-10 relative">Our Programs</h1>
        <p className="text-xl max-w-3xl mx-auto text-slate-300 leading-relaxed z-10 relative">
          Discover the distinct pillars of BharatYuva designed to create specialized focus areas 
          and drive interdisciplinary innovation.
        </p>
      </div>

      {/* Grid Section */}
      <div className="py-24 px-6 sm:px-12 bg-slate-50 min-h-screen">
        <motion.div 
          className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {programs.map((prog, idx) => (
            <motion.div key={idx} variants={itemVariants}>
              <Link to={prog.path} className="block group h-full">
                <div className={`bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border-t-8 ${prog.colorClass} h-full flex flex-col justify-between transform group-hover:-translate-y-2`}>
                  <div>
                    <div className="bg-slate-50 inline-block p-4 rounded-2xl mb-6 shadow-inner group-hover:scale-110 transition-transform">
                      {prog.icon}
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800 mb-4">{prog.title}</h2>
                    <p className="text-slate-600 text-lg leading-relaxed mb-8">
                      {prog.description}
                    </p>
                  </div>
                  <div className="flex items-center text-amber-600 font-bold group-hover:text-amber-700 transition-colors">
                    <span>Explore Wing</span>
                    <ArrowRight size={20} className="ml-2 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
