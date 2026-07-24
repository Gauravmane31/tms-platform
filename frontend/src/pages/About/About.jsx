import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      {/* Hero Section */}
      <div className="bg-slate-900 text-white py-20 px-6 sm:px-12 text-center relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold text-amber-500 mb-6 drop-shadow-md">About BharatYuva</h1>
          <p className="text-lg md:text-2xl max-w-2xl mx-auto text-slate-300 leading-relaxed">
            Empowering the youth through innovative programs in Life Sciences, Technology, and Agriculture.
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="py-20 px-6 sm:px-12 bg-slate-50 text-slate-800">
        <div className="max-w-5xl mx-auto space-y-16">
          <section>
            <h2 className="text-3xl font-bold border-b-4 border-amber-500 pb-2 inline-block mb-6">Our Mission</h2>
            <p className="text-lg leading-relaxed text-slate-600">
              BharatYuva is a proactive movement aiming to foster scientific temper and social responsibility among the youth. 
              We organize workshops, provide platforms for cutting-edge discussions, and launch on-ground initiatives driving tangible change 
              in our communities and across the nation.
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-3xl shadow-xl border-t-8 border-emerald-500 hover:shadow-2xl transition-shadow"
            >
              <h3 className="text-2xl font-bold mb-4 text-emerald-600">Our Name & Meaning</h3>
              <p className="text-slate-600 text-[17px] leading-relaxed mb-4">
                <strong>Tarunavadaanenasaha Muktbharatonnayana Samstha (TMS)</strong> are the transcribed words of Sanskrit:
              </p>
              <div className="bg-emerald-50 text-emerald-900 font-bold p-4 rounded-xl border border-emerald-100 text-lg mb-4 text-center">
                तरुणावदानेनसह मुक्तभारतौन्नयनसंस्था
              </div>
              <p className="text-slate-600 text-[17px] leading-relaxed">
                which translates to: <em>"Open Bharat development with Youth Contribution foundation."</em>
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-xl border-t-8 border-amber-500 hover:shadow-2xl transition-shadow flex flex-col justify-center text-center relative overflow-hidden"
            >
              <div className="absolute opacity-5 -right-4 -top-4 text-9xl">"</div>
              <h3 className="text-[28px] font-black text-slate-800 leading-snug mb-2">
                "कुछ बनने का सपना मत देखो,
                <br />
                कुछ करने का सपना देखो"
              </h3>
              <p className="text-slate-500 italic mb-6">
                (Don't dream of becoming something, dream of doing something)
              </p>
              <p className="text-amber-600 font-bold tracking-wide">— Prime Minister of Bharat</p>
            </motion.div>
          </div>

          <section className="bg-slate-900 text-white p-10 md:p-16 rounded-[2rem] shadow-2xl relative overflow-hidden">
             <div className="absolute w-96 h-96 bg-blue-500/20 blur-3xl rounded-full -top-10 -right-10 pointer-events-none"></div>
             
             <div className="relative z-10 max-w-4xl mx-auto">
               <h2 className="text-3xl md:text-5xl font-black text-amber-500 mb-8 border-b-2 border-slate-700 pb-4 inline-block">Song Of Youth</h2>
               <div className="space-y-6 text-slate-300 text-lg md:text-xl leading-relaxed italic border-l-4 border-amber-500 pl-6">
                 <p>
                   "As a young citizen of India, armed with technology, knowledge, and love for my nation, I realize, small aim is a crime. I will work and sweat for a great vision, the vision of transforming India into a developed nation, powered by economic strength with value system.
                 </p>
                 <p>
                   I am one of the citizens of the billion; Only the vision will ignite a billion souls. It has entered into me; The ignited soul compared to any resource is the most powerful resource on the earth, above the earth and under the earth. I will keep the lamp of knowledge burning to achieve the vision - Developed India.
                 </p>
                 <p>
                   If we work and sweat for the great vision with ignited minds, the transformation leading to the birth of vibrant developed India will happen. I pray the Almighty: 'May the divine peace with beauty enter into our people; Happiness and good health blossom in our bodies, minds, and souls'."
                 </p>
               </div>
               <div className="mt-8 text-right">
                 <p className="text-2xl font-bold text-white">— A.P.J. Abdul Kalam</p>
                 <p className="text-amber-500 font-semibold">(Former President of India)</p>
               </div>
             </div>
          </section>
        </div>
      </div>
    </motion.div>
  );
}
