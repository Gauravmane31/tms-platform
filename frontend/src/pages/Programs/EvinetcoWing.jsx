import React from 'react';
import { motion } from 'framer-motion';
import { Wifi, Laptop, Globe, HandHeart } from 'lucide-react';

export default function EvinetcoWing() {
  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      {/* Hero Section */}
      <div className="bg-slate-900 text-white py-24 px-6 sm:px-12 relative overflow-hidden text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold text-amber-500 mb-4 drop-shadow-md tracking-tight">EViNetCo</h1>
        <p className="text-xl max-w-3xl mx-auto text-slate-300 leading-relaxed font-semibold italic">
          Every Village with InterNet Computer
        </p>
        <p className="mt-8 text-slate-400 max-w-2xl mx-auto">
          Inspired by the Provision of Urban Amenities in Rural Areas (PURA) project introduced by our former President Dr. A.P.J. Abdul Kalam.
        </p>
      </div>

      <div className="py-24 px-6 sm:px-12 bg-slate-50 text-slate-800">
        <div className="max-w-5xl mx-auto space-y-20">
          
          <section>
            <h2 className="text-3xl font-bold border-b-4 border-amber-500 pb-2 inline-block mb-6">Bridging the Digital Divide</h2>
            <div className="text-lg text-slate-600 leading-relaxed space-y-6">
              <p>
                <strong>EViNetCo</strong> stands for Every Village with InterNet Computer (ref. as Node). The idea behind this project is to bring internet facilities to rural areas. The internet is the fastest and most effective way of information sharing globally.
              </p>
              <p>
                The task is to have a network of Nodes in every village formed by two primary methods:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-slate-700 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <li><strong className="text-emerald-700">Collecting existing nodes:</strong> Whoever already has computers/laptops in the villages.</li>
                <li><strong className="text-emerald-700">New Nodes:</strong> Giving away donated computers/laptops to eligible candidates.</li>
              </ul>
              
              <h3 className="text-2xl font-bold mt-8 text-slate-800 mb-4">Core Benefits</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    "Young graduates benefit from computer knowledge.",
                    "Connecting the world with remote villages where agriculture dominates.",
                    "Indians worldwide using social media can try to address local remote problems.",
                    "Thirst and opportunities for accurate information can be created."
                  ].map((benefit, idx) => (
                    <div key={idx} className="flex items-start bg-slate-100 p-4 rounded-xl">
                      <Wifi className="text-amber-500 mr-3 mt-1 flex-shrink-0" size={20} />
                      <span className="text-sm font-medium text-slate-700">{benefit}</span>
                    </div>
                  ))}
              </div>
            </div>
          </section>

          <section className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border-t-8 border-emerald-500">
             <h2 className="text-2xl font-black text-emerald-800 mb-6 text-center">Our Benefactors & Network Growth</h2>
             <p className="text-slate-600 mb-10 text-center max-w-2xl mx-auto">
               IndiaYouth is proud to announce its steps towards spreading these nodes. We gratefully acknowledge our early benefactors.
             </p>
             
             <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-4">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center text-slate-400">
                      <Globe size={32} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-slate-800">Prof. IVD Murthy</h4>
                      <p className="text-sm text-amber-600 font-semibold">Osmania University</p>
                    </div>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    A vastly experienced German Language professor, Prof. Murthy began a journey to interact with the youth of today. With his blessings, goodwill, and contributions, we hope to reach many young minds.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center text-slate-400">
                      <Laptop size={32} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-slate-800">Mr. B.Ram Chander Ayyappa</h4>
                      <p className="text-sm text-emerald-600 font-semibold">Chemistry Masters</p>
                    </div>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    A teacher who faced difficulties at a young age, he believed in his skills and shares them with students. Provided with a laptop from our network, he now promotes future events, interactively aiding 12 to 16-year-olds.
                  </p>
                </div>
             </div>

             <div className="mt-12 bg-emerald-50 rounded-xl p-6 text-center">
                 <HandHeart className="mx-auto text-emerald-500 mb-3" size={32} />
                 <p className="text-emerald-900 font-medium">
                   If you are eligible, or if you know someone who can benefit from this network, please reach out to provide details and claim a node!
                 </p>
             </div>
          </section>

        </div>
      </div>
    </motion.div>
  );
}
