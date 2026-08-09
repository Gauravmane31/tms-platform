import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Rocket, Briefcase, Users, BookOpen, TrendingUp, ChevronRight, Star, MapPin } from 'lucide-react'
import api from '../api/client'
import Meta from '../components/SEO/Meta'
import IndiaMap from '../components/IndiaMap'

/* ─── Variants ─── */
const fadeUp  = { hidden:{ opacity:0, y:32 }, show:{ opacity:1, y:0, transition:{ duration:0.65, ease:[0.22,1,0.36,1] } } }
const fadeIn  = { hidden:{ opacity:0 },       show:{ opacity:1, transition:{ duration:0.6 } } }
const stagger = { hidden:{},                  show:{ transition:{ staggerChildren:0.13 } } }

/* ─── Static fallbacks (shown before / if API fails) ─── */
const STATIC_STATS = [
  { key:'youth',     v:'200+', l:'Youth Engaged'   },
  { key:'tasks',     v:'50+',  l:'Open Tasks'       },
  { key:'wings',     v:'4+',   l:'Strategic Wings'  },
  { key:'openness',  v:'100%', l:'Open Results'     },
]

const pillars = [
  { icon:<Users size={26} className="text-orange-500"/>,   title:'Open Collaboration', tag:'Our Model',       desc:'Goal-oriented participants interact over development tasks. All results are freely shared — building a knowledge commons for Bharat.', to:'/mission',     border:'border-orange-200', bg:'from-orange-50 to-amber-50',   dot:'bg-orange-500' },
  { icon:<BookOpen size={26} className="text-blue-600"/>,  title:'Knowledge Domains',  tag:'Multi-Domain',   desc:'From Life Sciences & computational biology to legal research and business intelligence — operating across critical national sectors.', to:'/initiatives',  border:'border-blue-200',   bg:'from-blue-50 to-indigo-50',    dot:'bg-blue-600'   },
  { icon:<Briefcase size={26} className="text-green-600"/>,title:'Real-World Impact',  tag:'AICTE Recognized',desc:'Six-month remote internships via AICTE and Internshala. Work on real tasks that create measurable national impact.', to:'/internships',   border:'border-green-200',  bg:'from-green-50 to-teal-50',     dot:'bg-green-600'  },
]

export default function Home() {
  const [stats, setStats] = useState(STATIC_STATS)

  useEffect(() => {
    // Fetch live counts from all 3 APIs in parallel
    Promise.allSettled([
      api.get('/internships/?page_size=1'),
      api.get('/open-tasks/?page_size=1'),
      api.get('/initiatives/?page_size=1'),
    ]).then(([internships, tasks, initiatives]) => {
      const iCount = internships.status === 'fulfilled' ? internships.value.data.count : null
      const tCount = tasks.status       === 'fulfilled' ? tasks.value.data.count       : null
      const wCount = initiatives.status === 'fulfilled' ? initiatives.value.data.count  : null

      setStats([
        { key:'youth',    v: iCount != null ? `${iCount * 50}+` : '200+', l:'Youth Engaged'  },
        { key:'tasks',    v: tCount != null ? `${tCount}+`      : '50+',  l:'Open Tasks'     },
        { key:'wings',    v: wCount != null ? `${wCount}+`      : '4+',   l:'Active Programs' },
        { key:'openness', v: '100%',                                       l:'Open Results'   },
      ])
    })
  }, [])

  return (
    <div className="overflow-x-hidden bg-white">

      {/* ═══ HERO ═══ */}
      <section className="relative min-h-screen bg-blue-900 flex items-center overflow-hidden">

        {/* Animated blobs */}
        <motion.div animate={{ scale:[1,1.15,1], x:[0,25,0], y:[0,-40,0] }} transition={{ duration:10, repeat:Infinity, ease:'easeInOut' }}
          className="absolute -top-24 -left-24 w-[500px] h-[500px] rounded-full bg-orange-500/15 blur-[80px] pointer-events-none"
        />
        <motion.div animate={{ scale:[1,1.2,1], x:[0,-20,0], y:[0,30,0] }} transition={{ duration:13, repeat:Infinity, ease:'easeInOut', delay:2 }}
          className="absolute top-1/3 -right-20 w-[400px] h-[400px] rounded-full bg-blue-400/15 blur-[70px] pointer-events-none"
        />
        <motion.div animate={{ scale:[1,1.1,1], x:[0,15,0], y:[0,-20,0] }} transition={{ duration:9, repeat:Infinity, ease:'easeInOut', delay:4 }}
          className="absolute -bottom-20 left-1/3 w-[350px] h-[350px] rounded-full bg-green-500/10 blur-[80px] pointer-events-none"
        />

        {/* Fine grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />

        {/* Spinning chakra */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          className="absolute right-0 top-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none hidden lg:block"
        >
          <div className="w-[560px] h-[560px] rounded-full border-[36px] border-white" />
        </motion.div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-36 lg:py-52">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div variants={stagger} initial="hidden" animate="show">

            {/* Tag */}
            <motion.div variants={fadeIn}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-orange-300 text-xs font-semibold tracking-widest uppercase mb-8 backdrop-blur-sm"
            >
              <Star size={11} className="fill-orange-400 text-orange-400 animate-pulse" />
              Open Bharat Development Initiative
              <Star size={11} className="fill-orange-400 text-orange-400 animate-pulse" />
            </motion.div>

            {/* Headline */}
            <motion.h1 variants={fadeUp} className="font-display font-black text-[clamp(2.6rem,6vw,5.2rem)] leading-[1.06] text-white tracking-tight mb-6">
              Empowering{' '}
              <span className="text-gradient-saffron">India</span>{' '}
              Through<br />
              Youth-Led{' '}
              <span className="text-green-400">Open</span>{' '}
              Development
            </motion.h1>

            <motion.p variants={fadeUp} className="text-blue-100/80 text-xl leading-relaxed mb-10">
              Inspired by Dr. A.P.J. Abdul Kalam's vision — TMS Foundation channels India's youth
              energy into open, collaborative work that benefits the nation with freely shared results.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
              <motion.div whileHover={{ scale:1.04, y:-2 }} whileTap={{ scale:0.97 }}>
                <Link to="/initiatives"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold rounded-2xl shadow-glow-orange hover:from-orange-400 hover:to-orange-500 transition-colors"
                >
                  <Rocket size={17} /> Explore Workshops <ChevronRight size={15} />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale:1.04, y:-2 }} whileTap={{ scale:0.97 }}>
                <Link to="/internships"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 border border-white/25 text-white font-semibold rounded-2xl hover:bg-white/18 transition-all backdrop-blur-sm"
                >
                  <Briefcase size={17} /> Apply for Internships <ArrowRight size={15} />
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* ── India Map Panel ── */}
          <motion.div
            initial={{ opacity:0, x:60 }}
            animate={{ opacity:1, x:0 }}
            transition={{ duration:0.9, ease:[0.22,1,0.36,1], delay:0.3 }}
            className="hidden lg:flex flex-col items-center gap-4"
          >
            {/* glassy card */}
            <div className="relative w-full max-w-xl rounded-3xl border border-white/20 bg-white/8 backdrop-blur-md shadow-2xl p-4 overflow-hidden">
              {/* shimmer ring */}
              <motion.div
                animate={{ rotate:360 }}
                transition={{ duration:30, repeat:Infinity, ease:'linear' }}
                className="absolute -top-16 -right-16 w-48 h-48 rounded-full border-2 border-orange-400/20 pointer-events-none"
              />
              <div className="text-center mb-2">
                <span className="inline-flex items-center gap-1.5 text-orange-300 text-[11px] font-bold tracking-widest uppercase">
                  <MapPin size={10}/> Interactive India Map
                </span>
              </div>
              <IndiaMap onStateClick={({ name }) => console.log('Clicked:', name)} />
              <p className="text-center text-blue-200/60 text-[11px] mt-2">Hover or click any state to explore</p>
            </div>

            {/* small stat pills below map */}
            <div className="flex gap-3">
              {[
                { emoji:'🗺️', label:'28 States' },
                { emoji:'⚡', label:'8 UTs' },
                { emoji:'🌏', label:'Pan India' },
              ].map(({ emoji, label }) => (
                <motion.div
                  key={label}
                  whileHover={{ y:-2, scale:1.05 }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/80 text-xs font-semibold backdrop-blur-sm"
                >
                  {emoji} {label}
                </motion.div>
              ))}
            </div>
          </motion.div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-white to-transparent pointer-events-none" />
      </section>

      {/* ═══ STATS BAND ═══ */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={stagger} initial="hidden" whileInView="show"
            viewport={{ once:true, amount:0.5 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-8"
          >
            {stats.map(({ key, v, l }) => (
              <motion.div key={key || l} variants={fadeUp} className="text-center group">
                <motion.div
                  key={v}   /* re-triggers spring when value changes from API */
                  initial={{ scale:0.5, opacity:0 }}
                  animate={{ scale:1, opacity:1 }}
                  whileInView={{ scale:1, opacity:1 }}
                  viewport={{ once:true }}
                  transition={{ type:'spring', stiffness:200, delay:0.1 }}
                  className="font-display font-black text-4xl text-blue-900 mb-1 group-hover:text-orange-500 transition-colors duration-300"
                >
                  {v}
                </motion.div>
                <div className="text-gray-500 text-sm">{l}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══ THREE PILLARS ═══ */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true, amount:0.4 }} transition={{ duration:0.65 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 text-orange-600 text-xs font-bold tracking-widest uppercase mb-3">What We Do</span>
            <h2 className="font-display font-black text-4xl sm:text-5xl text-blue-900 tracking-tight">Three Pillars of Impact</h2>
            <p className="mt-4 text-gray-500 text-lg max-w-xl mx-auto">Everything we build is open, collaborative, and directed at India's national development.</p>
          </motion.div>

          <motion.div
            variants={stagger} initial="hidden" whileInView="show"
            viewport={{ once:true, amount:0.15 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {pillars.map(({ icon, title, tag, desc, to, border, bg, dot }) => (
              <motion.div key={title} variants={fadeUp} whileHover={{ y:-8, scale:1.01 }} transition={{ type:'spring', stiffness:250 }}>
                <Link to={to}
                  className={`group flex flex-col h-full p-8 rounded-3xl bg-gradient-to-b ${bg} border ${border} hover:shadow-card-hover transition-shadow duration-300`}
                >
                  <div className="flex items-center justify-between mb-6">
                    <motion.div
                      whileHover={{ rotate:10, scale:1.1 }}
                      className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-card"
                    >
                      {icon}
                    </motion.div>
                    <span className="text-[10px] font-bold px-3 py-1 bg-white/80 rounded-full border border-gray-200 text-gray-500 tracking-widest uppercase">{tag}</span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-blue-900 mb-3">{title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed flex-grow">{desc}</p>
                  <div className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-blue-800 group-hover:text-orange-500 transition-colors group-hover:gap-2.5">
                    Learn more <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══ KALAM STRIPE ═══ */}
      <section className="py-20 bg-blue-900 relative overflow-hidden">
        <motion.div animate={{ scale:[1,1.15,1] }} transition={{ duration:12, repeat:Infinity }}
          className="absolute top-6 right-12 w-64 h-64 rounded-full bg-orange-400/10 blur-[60px] pointer-events-none"
        />

        <motion.div
          initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true, amount:0.5 }} transition={{ duration:0.7 }}
          className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <motion.div
            initial={{ scale:0 }} whileInView={{ scale:1 }}
            viewport={{ once:true }} transition={{ type:'spring', delay:0.2, stiffness:180 }}
            className="text-7xl font-display font-black text-orange-400/40 leading-none mb-0 -mb-4"
          >
            "
          </motion.div>
          <blockquote className="font-display font-semibold text-2xl sm:text-3xl text-white leading-snug italic">
            Ignited minds are the most powerful resource on earth.
          </blockquote>
          <cite className="block mt-5 text-orange-400 font-semibold text-sm not-italic tracking-wide">
            — Dr. A.P.J. Abdul Kalam · Song of Youth
          </cite>
          <motion.div whileHover={{ scale:1.04 }} whileTap={{ scale:0.97 }} className="mt-8 inline-block">
            <Link to="/mission"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 border border-white/20 text-white font-semibold text-sm hover:bg-white/18 transition-all"
            >
              Read Our Full Mission <ArrowRight size={14} />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* ═══ FINAL CTA ═══ */}
      <section className="py-20 bg-gradient-to-r from-orange-50 via-amber-50 to-orange-50 border-y border-orange-100">
        <motion.div
          initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true, amount:0.5 }} transition={{ duration:0.65 }}
          className="max-w-3xl mx-auto px-4 text-center"
        >
          <h2 className="font-display font-black text-4xl sm:text-5xl text-blue-900 tracking-tight mb-4">
            Ready to contribute<br />to Bharat?
          </h2>
          <p className="text-gray-600 text-lg mb-10">
            Join hundreds of youth already part of the open development movement.
          </p>
          <motion.div whileHover={{ scale:1.05, y:-2 }} whileTap={{ scale:0.97 }}>
            <Link to="/internships"
              className="inline-flex items-center gap-2 px-9 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-black text-lg rounded-2xl shadow-glow-orange hover:from-orange-400 hover:to-orange-500 transition-colors"
            >
              <Rocket size={20} /> Start Your Journey
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </div>
  )
}
