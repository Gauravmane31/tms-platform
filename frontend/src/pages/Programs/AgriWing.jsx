import React from 'react';
import { motion } from 'framer-motion';
import { Sprout, IndianRupee, Quote } from 'lucide-react';

export default function AgriWing() {
  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      {/* Hero Section */}
      <div className="bg-slate-900 py-24 px-6 sm:px-12 text-center text-white relative overflow-hidden">
        <h1 className="text-5xl md:text-7xl font-extrabold text-amber-500 mb-6 relative z-10">Agriculture Wing</h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto text-slate-300 relative z-10 font-light leading-relaxed">
          Assisting farmers in rural areas with modern solutions, introducing cutting-edge technologies, and striving together to achieve profitable and sustainable yields.
        </p>
      </div>

      <div className="py-20 px-6 sm:px-12 bg-slate-50 text-slate-800">
        <div className="max-w-4xl mx-auto space-y-16">
          
          <section>
            <p className="text-lg leading-relaxed text-slate-600 mb-6 drop-shadow-sm font-medium">
              Agriculture in India has a heavily rooted history. Today, India ranks second globally in farm output. Despite its declining share in GDP, it remains the largest economic sector and plays a pivotal role in India's socio-economic development. 
            </p>
            <p className="text-lg leading-relaxed text-slate-600">
              India is the world's largest producer of milk, cashews, tea, and ginger. However, India's population is growing faster than its ability to scale production. Our Agriculture Wing aims to merge modern youth education with traditional farming grids.
            </p>
          </section>

          <section className="bg-white rounded-[2rem] p-8 md:p-12 shadow-xl border border-slate-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none">
              <Sprout size={400} />
            </div>

            <div className="relative z-10">
              <span className="bg-emerald-100 text-emerald-700 font-bold px-4 py-1.5 rounded-full text-xs uppercase tracking-wider mb-6 inline-block">Case Study</span>
              <h2 className="text-2xl md:text-3xl font-black text-slate-800 mb-6">A young farmer producing huge profits with diverse crops</h2>
              
              <div className="prose prose-lg text-slate-600">
                <p>
                  People usually engaged with politics cannot focus on other fields. But there is a young gun from Kurnool district of Andhra Pradesh, basically an Agriculture graduate, associated with politics, attracting everybody with his diverse agricultural successes.
                </p>
                <p className="font-bold text-slate-900 border-l-4 border-amber-500 pl-4 my-6">
                  He is none other than Ruddireddy Radhakrishna, Loksatta party in-charge of Allagadda constituency.
                </p>
                <p>
                  Born in Kandukoors, he never tried for IT/corporate jobs. He chose his 30-acre agricultural land as his employment. While others focused on regular crops like Paddy or Cotton, Radhakrishna chose <strong>Kalingara (Melon)</strong>, Rose, and Yellow lentil (Toor dal PRG 158).
                </p>
                
                <div className="bg-green-50 p-6 rounded-2xl my-8 border border-green-100 flex gap-4">
                  <div className="mt-1 text-green-600"><IndianRupee size={28} /></div>
                  <p className="text-green-900 m-0">
                    He invested only <strong>Rs. 6,000</strong>. Melons weighing round about 20Kgs yielded a crop worth <strong>Rs. 12,000</strong> in just 65 days! There is a proven profit of almost one lakh rupees for a one-acre land doing experimental crops.
                  </p>
                </div>

                <p>
                  Currently, he is obtaining huge yields of PRG 158 Yellow Lentil, which perfectly sustains in lands with high scarcity of water. His agricultural leap is inspiring young minds to return to their farming roots with innovation.
                </p>
                <div className="text-right text-xs text-slate-400 font-medium italic mb-10">Source: Eenadu Telugu newspaper dated Wednesday, 8th December 2010.</div>
              </div>

              <div className="relative mt-12 bg-slate-800 rounded-3xl p-8 text-slate-300 italic shadow-2xl">
                <Quote className="absolute -top-4 -left-4 text-emerald-500 bg-white rounded-full p-2 w-12 h-12 shadow-lg" />
                <p className="text-lg leading-relaxed relative z-10">
                  "Although I am an Agriculture graduate, I never had faith in this field to do a job. That is why I chose my favorite field of work, Agriculture farming. I want to change the agriculture methods in this area by experimenting with different crops. I am attracted towards Loksatta head Jayaprakash Narayana's wishes and take part actively."
                </p>
                <p className="font-bold text-emerald-400 mt-4 text-right not-italic">— Ruddireddy Radhakrishna</p>
              </div>
            </div>
          </section>

        </div>
      </div>
    </motion.div>
  );
}
