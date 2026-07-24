import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, MapPin, MonitorPlay, CheckSquare, Layers, Users, Video } from 'lucide-react'
import Meta from '../components/SEO/Meta'
import ScheduleTab from '../components/CAiSMD/ScheduleTab'
import RegistrationModal from '../components/CAiSMD/RegistrationModal'

const stagger = { hidden:{}, show:{ transition:{ staggerChildren: 0.1 } } }
const fadeUp  = { hidden:{ opacity:0, y:20 }, show:{ opacity:1, y:0, transition:{ duration:0.5 } } }

const formats = [
  { icon: <MonitorPlay />, title: 'Keynote Sessions', time: '30-60 mins', bg: 'bg-amber-500/10 text-amber-500', desc: 'Expert insights from leading computational biologists and drug discovery pioneers.' },
  { icon: <Layers />, title: 'Hands-on Workshops', time: '90 mins', bg: 'bg-emerald-500/10 text-emerald-400', desc: 'Live coding and software tutorials covering AutoDock, ChEMBL, and ML models.' },
  { icon: <Video />, title: 'Oral Presentations', time: '15 mins', bg: 'bg-blue-500/10 text-blue-400', desc: 'Selected research presentations by Ph.D. scholars and postdoctoral researchers.' },
  { icon: <CheckSquare />, title: 'Flash & Posters', time: '5 mins', bg: 'bg-fuchsia-500/10 text-fuchsia-400', desc: 'Rapid-fire lightning talks and digital poster presentations for M.Sc students.' },
]

export default function CAiSMD() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <div className="bg-slate-900 min-h-screen">
      <Meta 
        title="CAiSMD 2024 Hub | TMS Foundation"
        description="Computational Applications in Secondary Metabolite Discovery. The premier workshop uniting computational biology with open-source development."
      />

      {/* ── HERO ── */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Glows */}
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div variants={stagger} initial="hidden" animate="show" className="max-w-4xl mx-auto text-center">
            
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800/80 border border-slate-700 text-amber-500 text-xs font-bold tracking-widest uppercase mb-6 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              Registration Open
            </motion.div>
            
            <motion.h1 variants={fadeUp} className="font-display font-black text-[clamp(2.5rem,5vw,4.5rem)] text-white leading-tight mb-6 tracking-tight">
              CAiSMD <span className="text-amber-500">2024</span> Hub
            </motion.h1>
            
            <motion.p variants={fadeUp} className="text-xl text-slate-300 leading-relaxed mb-10 max-w-3xl mx-auto">
              Computational Applications in Secondary Metabolite Discovery. Uniting global scientific talent to advance open-source drug discovery methodologies.
            </motion.p>
            
            <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-6 mb-12">
              <div className="flex items-center gap-2 text-slate-300 font-medium bg-slate-800/50 px-5 py-2.5 rounded-xl border border-slate-700 backdrop-blur-sm">
                <Calendar size={18} className="text-amber-500" /> Nov 15 – 17, 2024
              </div>
              <div className="flex items-center gap-2 text-slate-300 font-medium bg-slate-800/50 px-5 py-2.5 rounded-xl border border-slate-700 backdrop-blur-sm">
                <MapPin size={18} className="text-emerald-500" /> Univ. of Buea & Virtual
              </div>
              <div className="flex items-center gap-2 text-slate-300 font-medium bg-slate-800/50 px-5 py-2.5 rounded-xl border border-slate-700 backdrop-blur-sm">
                <Users size={18} className="text-blue-500" /> Free Registration
              </div>
            </motion.div>

            <motion.div variants={fadeUp}>
              <button 
                onClick={() => setModalOpen(true)}
                className="inline-flex justify-center items-center px-10 py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-900 font-black text-lg rounded-2xl shadow-glow-amber transition-all hover:-translate-y-1"
              >
                Register Now
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── FORMATS GRID ── */}
      <section className="py-24 border-y border-slate-800 bg-slate-900/50 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, amount:0.2 }} className="text-center mb-16">
            <h2 className="font-display font-black text-3xl sm:text-4xl text-white mb-4">Workshop Formats</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Presenting cutting-edge research through engaging and interactive delivery modes tailored for all career levels.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {formats.map((f, i) => (
              <motion.div 
                key={f.title}
                initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay: i * 0.1 }}
                className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 backdrop-blur-sm hover:bg-slate-800 transition-colors"
              >
                <div className="flex justify-between items-start mb-5">
                  <div className={`p-3 rounded-xl ${f.bg}`}>{f.icon}</div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-700/50 text-slate-300">{f.time}</span>
                </div>
                <h3 className="font-display font-bold text-lg text-white mb-2">{f.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SCHEDULE COMPONENT ── */}
      <section className="py-24 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} className="mb-12">
            <h2 className="font-display font-black text-3xl sm:text-4xl text-white mb-4">Live Schedule</h2>
            <p className="text-slate-400">All times are Central Africa Time (CAT). Filter by day below.</p>
          </motion.div>

          <ScheduleTab />
        </div>
      </section>

      {/* Registration Modal Overlay */}
      <RegistrationModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  )
}
