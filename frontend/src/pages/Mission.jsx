import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Target, Share2, Globe, Zap, ChevronRight, BookOpen } from 'lucide-react'

const fadeUp  = { hidden:{ opacity:0, y:28 }, show:{ opacity:1, y:0, transition:{ duration:0.65, ease:[0.22,1,0.36,1] } } }
const fadeL   = { hidden:{ opacity:0, x:-30 }, show:{ opacity:1, x:0, transition:{ duration:0.65, ease:[0.22,1,0.36,1] } } }
const fadeR   = { hidden:{ opacity:0, x:30 },  show:{ opacity:1, x:0, transition:{ duration:0.65, ease:[0.22,1,0.36,1] } } }
const stagger = { hidden:{}, show:{ transition:{ staggerChildren:0.12 } } }

const principles = [
  { icon:<Target size={22} className="text-orange-500"/>,  title:'Goal-Oriented Tasks',    text:'Every participant has a specific deliverable task — no vague volunteering. Defined inputs, defined open national outputs.',             color:'bg-orange-100 border-orange-200' },
  { icon:<Share2 size={22} className="text-blue-600"/>,    title:'Free & Open Results',    text:'All research, code, datasets, and briefs are published openly. Knowledge created for Bharat belongs to Bharat.',                      color:'bg-blue-100 border-blue-200'   },
  { icon:<Globe size={22} className="text-green-600"/>,    title:'Collaborative Ecosystem', text:'Cross-disciplinary youth from all over India work virtually — bridging science, law, tech and business for one national purpose.',   color:'bg-green-100 border-green-200' },
  { icon:<Zap size={22} className="text-purple-600"/>,     title:'Youth-Powered Engine',    text:'We harness peak-energy, peak-curiosity youth — India\'s greatest asset — and direct them purposefully at national transformation.', color:'bg-purple-100 border-purple-200'},
]

const domains = [
  { e:'🔬', n:'Life Sciences'       },{ e:'💊', n:'Drug Discovery'     },
  { e:'⚖️', n:'Legal Research'     },{ e:'📊', n:'Business Intelligence'},
  { e:'💻', n:'Web Technology'      },{ e:'🧬', n:'Bioinformatics'      },
  { e:'👥', n:'Human Resources'     },{ e:'📐', n:'Data Sciences'       },
]

export default function Mission() {
  return (
    <div className="overflow-x-hidden bg-white">

      {/* ═══ HERO ═══ */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 py-24 overflow-hidden">
        <motion.div animate={{ scale:[1,1.2,1], x:[0,20,0] }} transition={{ duration:11, repeat:Infinity }}
          className="absolute -top-16 -left-16 w-72 h-72 rounded-full bg-orange-400/10 blur-[60px] pointer-events-none" />
        <motion.div animate={{ scale:[1,1.1,1], x:[0,-15,0] }} transition={{ duration:9, repeat:Infinity, delay:3 }}
          className="absolute bottom-0 right-16 w-56 h-56 rounded-full bg-green-400/10 blur-[50px] pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />

        <motion.div initial={{ opacity:0, y:24 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.7 }}
          className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-orange-500/20 border border-orange-400/30 text-orange-300 text-xs font-bold tracking-widest uppercase mb-6">Our Philosophy</span>
          <h1 className="font-display font-black text-5xl sm:text-6xl text-white tracking-tight leading-[1.05]">
            The Mission of<br /><span className="text-gradient-saffron">TMS Foundation</span>
          </h1>
          <p className="mt-6 text-blue-100/80 text-xl max-w-2xl mx-auto leading-relaxed">
            Open Bharat development — every youth contribution leaves a free, lasting impact on the nation.
          </p>
        </motion.div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* ═══ KALAM QUOTE ═══ */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity:0, y:32 }} whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true, amount:0.25 }} transition={{ duration:0.8 }}
            className="relative rounded-3xl overflow-hidden border border-gray-100 shadow-card-hover"
          >
            {/* BG gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-indigo-900" />
            <motion.div animate={{ scale:[1,1.2,1] }} transition={{ duration:14, repeat:Infinity }}
              className="absolute top-0 right-0 w-[360px] h-[360px] rounded-full bg-orange-500/8 blur-[90px] pointer-events-none" />
            <motion.div animate={{ scale:[1,1.1,1] }} transition={{ duration:11, repeat:Infinity, delay:4 }}
              className="absolute bottom-0 left-0 w-[280px] h-[280px] rounded-full bg-blue-400/8 blur-[70px] pointer-events-none" />

            <div className="relative p-10 md:p-14">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-9 h-9 rounded-xl bg-orange-500/20 border border-orange-400/30 flex items-center justify-center">
                  <BookOpen size={18} className="text-orange-300" />
                </div>
                <span className="text-orange-300/80 font-semibold text-xs tracking-widest uppercase">
                  Song of Youth · Dr. A.P.J. Abdul Kalam
                </span>
              </div>

              {/* Giant decorative quote mark */}
              <div className="absolute top-10 right-12 text-[9rem] leading-none font-display font-black text-orange-400/10 select-none pointer-events-none">"</div>

              <motion.blockquote
                variants={stagger} initial="hidden" whileInView="show"
                viewport={{ once:true, amount:0.2 }}
                className="space-y-5"
              >
                {[
                  '"I realize that a small country called India is going through major transformations to become a developed nation, and for this, the youth of India must be ignited and put to constructive work."',
                  '"Ignited minds are the most powerful resource on earth. Above earth, by sea, and in the domains of mind — youth hold the power. When they decide to do something, they will do it."',
                  '"They are adaptable, they learn fast, they are hungry for knowledge, and they are filled with energy. They are the dynamo of India. The day India\'s youth recognize their strength as a nation-building force, that will be the day India truly rises."',
                ].map((q, i) => (
                  <motion.p key={i} variants={fadeUp}
                    className={`leading-relaxed italic ${i===0 ? 'text-white font-display font-semibold text-xl sm:text-2xl' : i===1 ? 'text-blue-200 text-lg' : 'text-blue-300 text-base'}`}
                  >
                    {q}
                  </motion.p>
                ))}
              </motion.blockquote>

              <motion.div initial={{ opacity:0, y:16 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:0.4, duration:0.5 }} className="mt-10 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center font-display font-black text-white text-lg">K</div>
                <div>
                  <p className="text-white font-semibold text-sm">Dr. A.P.J. Abdul Kalam</p>
                  <p className="text-blue-300 text-xs">11th President of India · Missile Man of India</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══ OPEN COLLABORATION SPLIT ═══ */}
      <section className="py-24 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            <motion.div variants={fadeL} initial="hidden" whileInView="show" viewport={{ once:true, amount:0.3 }}>
              <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold tracking-widest uppercase mb-5">Core Model</span>
              <h2 className="font-display font-black text-4xl sm:text-5xl text-blue-900 tracking-tight leading-tight mb-6">
                What is{' '}<span className="text-gradient-saffron">Open Collaboration</span>?
              </h2>
              <div className="space-y-4 text-gray-600 text-base leading-relaxed">
                <p>Open Collaboration is an ecosystem where <strong className="text-blue-900">goal-oriented participants interact over tasks beneficial for Bharat's development</strong>.</p>
                <p>Every task has a defined deliverable. The output — research, code, legal brief, or dataset — is <strong className="text-blue-900">made freely available to all of India</strong>.</p>
                <p>Inspired by the open-source and Wikipedia model: crowdsourced, expert-guided, and national in scope. We create a <strong className="text-green-700">knowledge commons for Bharat</strong>.</p>
              </div>
              <motion.div whileHover={{ scale:1.04 }} whileTap={{ scale:0.97 }} className="mt-8 inline-block">
                <Link to="/initiatives"
                  className="inline-flex items-center gap-2 px-7 py-3 bg-blue-900 text-white font-bold rounded-xl hover:bg-orange-500 transition-colors duration-200"
                >
                  See Our Initiatives <ArrowRight size={15} />
                </Link>
              </motion.div>
            </motion.div>

            <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once:true, amount:0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {principles.map(({ icon, title, text, color }) => (
                <motion.div key={title} variants={fadeUp}
                  whileHover={{ y:-6, scale:1.02 }} transition={{ type:'spring', stiffness:250 }}
                  className={`p-5 rounded-2xl border ${color} bg-white/60 hover:shadow-card-hover transition-shadow duration-300 group`}
                >
                  <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>{icon}</div>
                  <h3 className="font-display font-semibold text-blue-900 mb-2 text-sm">{title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{text}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ DOMAINS ═══ */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2 initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:0.6 }}
            className="font-display font-bold text-3xl text-blue-900 mb-10"
          >
            Domains of National Work
          </motion.h2>
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once:true, amount:0.3 }} className="flex flex-wrap justify-center gap-3">
            {domains.map(({ e, n }) => (
              <motion.div key={n} variants={fadeUp}
                whileHover={{ scale:1.08, y:-3 }}
                className="flex items-center gap-2.5 px-4 py-3 bg-gray-50 rounded-2xl border border-gray-200 hover:bg-blue-50 hover:border-blue-300 hover:shadow-card transition-all duration-200 cursor-default group"
              >
                <span className="text-xl group-hover:scale-125 transition-transform duration-200">{e}</span>
                <span className="text-gray-700 text-sm font-medium">{n}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="py-16 bg-orange-500">
        <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, amount:0.5 }} transition={{ duration:0.6 }}
          className="max-w-4xl mx-auto px-4 text-center"
        >
          <h2 className="font-display font-black text-4xl text-white mb-4">Join the Open Development Movement</h2>
          <p className="text-orange-100 text-lg mb-8">Your skills, your time, directed at building a better India.</p>
          <motion.div whileHover={{ scale:1.04 }} whileTap={{ scale:0.97 }} className="inline-block">
            <Link to="/internships" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-orange-600 font-black rounded-2xl shadow-lg hover:shadow-orange-200/50 transition-shadow duration-200">
              Become a Contributor <ChevronRight size={18} />
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </div>
  )
}
