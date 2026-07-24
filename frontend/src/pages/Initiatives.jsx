import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Microscope, Dna, FlaskConical, Database, Brain, Code, Play, ExternalLink, ArrowRight, Award, ChevronRight, Calendar, AlertCircle } from 'lucide-react'
import api from '../api/client'
import { InitiativeCardSkeleton } from '../components/UI/SkeletonLoader'
import Meta from '../components/SEO/Meta'

const fadeUp  = { hidden:{ opacity:0, y:24 }, show:{ opacity:1, y:0, transition:{ duration:0.6, ease:[0.22,1,0.36,1] } } }
const stagger = { hidden:{}, show:{ transition:{ staggerChildren:0.1 } } }

const researchAreas = [
  { icon:<Dna size={18}/>,          label:'Genomics & Bioinformatics',    cls:'text-green-600 bg-green-100 border-green-200' },
  { icon:<FlaskConical size={18}/>, label:'Drug Discovery Research',      cls:'text-purple-600 bg-purple-100 border-purple-200' },
  { icon:<Database size={18}/>,     label:'Medical Data Sciences',        cls:'text-blue-600 bg-blue-100 border-blue-200' },
  { icon:<Brain size={18}/>,        label:'Computational Neuroscience',   cls:'text-orange-600 bg-orange-100 border-orange-200' },
  { icon:<Microscope size={18}/>,   label:'Secondary Metabolite Studies', cls:'text-teal-600 bg-teal-100 border-teal-200' },
  { icon:<Code size={18}/>,         label:'Clinical Data Analysis',       cls:'text-indigo-600 bg-indigo-100 border-indigo-200' },
]

const modules = [
  { c:'M01', t:'Introduction to Secondary Metabolites',  d:'Classification, biosynthesis pathways, and biological significance of plant and microbial secondary metabolites.' },
  { c:'M02', t:'Computational Tools & Databases',        d:'Hands-on with PubChem, ChEMBL, HMDB. Tools: RDKit, Open Babel, AutoDock Vina.' },
  { c:'M03', t:'Molecular Docking & ADMET Prediction',   d:'In-silico drug-likeness, toxicity profiling, and receptor-ligand interaction analysis.' },
  { c:'M04', t:'Machine Learning in Drug Discovery',     d:'Applying scikit-learn and deep learning to predict bioactivity of natural compounds.' },
  { c:'M05', t:'Network Pharmacology',                   d:'Target identification, pathway enrichment, and polypharmacology using Cytoscape.' },
  { c:'M06', t:'Capstone: Open Research Project',        d:'Participants conduct and present an original computational study for the open repository.' },
]

const otherWings = [
  { e:'⚖️', title:'Legal Research Wing',   desc:'NGO laws, 80G/12A compliance, CSR frameworks, governance research.',         tag:'Regulatory', bg:'bg-amber-50  border-amber-200' },
  { e:'📊', title:'BharatData Initiative', desc:'Open datasets on socioeconomic indicators, BI tools for policy research.',    tag:'Analytics',  bg:'bg-sky-50    border-sky-200'   },
  { e:'💻', title:'TechBharat Program',    desc:'Open-source digital tools for education, governance, and rural development.', tag:'Technology', bg:'bg-violet-50 border-violet-200' },
]

/* ─── Category badge colour map ─────────────────────────────────────────────── */
const CATEGORY_STYLE = {
  Workshop:        'bg-orange-100 border-orange-200 text-orange-700',
  'Research Wing': 'bg-green-100 border-green-200 text-green-700',
  Event:           'bg-blue-100 border-blue-200 text-blue-700',
}

export default function Initiatives() {
  const [apiInitiatives, setApiInitiatives] = useState([])
  const [loading, setLoading]               = useState(true)
  const [error,   setError]                 = useState(null)

  useEffect(() => {
    let cancelled = false
    api.get('/initiatives/')
      .then(({ data }) => {
        if (!cancelled) setApiInitiatives(data.results || [])
      })
      .catch(() => {
        if (!cancelled) setError('Could not load additional initiatives from the server.')
      })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [])

  return (
    <div className="overflow-x-hidden bg-white">
      <Meta
        title="Our Initiatives"
        description="Life Sciences Wing, CAiSMD Workshop, Legal Research, BharatData Initiative, and TechBharat — open programs producing freely shared national outputs."
      />

      {/* ═══ HERO ═══ */}
      <section className="relative bg-gradient-to-br from-blue-900 via-indigo-900 to-blue-800 py-24 overflow-hidden">
        <motion.div animate={{ scale:[1,1.2,1], x:[0,20,0] }} transition={{ duration:12, repeat:Infinity, delay:2 }}
          className="absolute -top-10 right-20 w-80 h-80 rounded-full bg-orange-400/10 blur-[60px] pointer-events-none" />
        <motion.div animate={{ scale:[1,1.15,1] }} transition={{ duration:10, repeat:Infinity }}
          className="absolute bottom-0 left-10 w-64 h-64 rounded-full bg-green-400/10 blur-[60px] pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />

        <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.7 }}
          className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-orange-500/20 border border-orange-400/30 text-orange-300 text-xs font-bold tracking-widest uppercase mb-6">Projects &amp; Wings</span>
          <h1 className="font-display font-black text-5xl sm:text-6xl text-white tracking-tight">
            Our <span className="text-gradient-saffron">Initiatives</span>
          </h1>
          <p className="mt-6 text-blue-100/80 text-xl max-w-2xl mx-auto leading-relaxed">
            Structured programs across Life Sciences, Technology, Legal, and Business — all producing open, freely available national outputs.
          </p>
        </motion.div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* ═══ DYNAMIC API INITIATIVES (if any) ═══ */}
      {(loading || apiInitiatives.length > 0 || error) && (
        <section className="py-16 bg-gray-50 border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:0.6 }} className="mb-10">
              <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold tracking-widest uppercase mb-3">Live from Admin</span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-blue-900 tracking-tight">Current Programs</h2>
              <p className="mt-2 text-gray-500">Managed via the admin panel — updated in real time.</p>
            </motion.div>

            {error && (
              <div className="mb-6 flex items-center gap-3 px-4 py-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 text-sm">
                <AlertCircle size={16} className="flex-shrink-0" />{error}
              </div>
            )}

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map(i => <InitiativeCardSkeleton key={i} />)}
              </div>
            ) : apiInitiatives.length > 0 ? (
              <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once:true, amount:0.1 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {apiInitiatives.map((item) => (
                  <motion.div key={item.id} variants={fadeUp} whileHover={{ y:-6, scale:1.01 }}
                    transition={{ type:'spring', stiffness:250 }}
                    className="group flex flex-col p-7 rounded-3xl bg-white border border-gray-200 hover:shadow-card-hover transition-shadow duration-300"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className={`text-[10px] font-black px-2.5 py-1 rounded-full border tracking-widest uppercase ${CATEGORY_STYLE[item.category] || 'bg-gray-100 border-gray-200 text-gray-600'}`}>
                        {item.category_display || item.category}
                      </span>
                      {item.date_held && (
                        <span className="flex items-center gap-1 text-xs text-gray-400">
                          <Calendar size={11} />
                          {new Date(item.date_held).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' })}
                        </span>
                      )}
                    </div>
                    <h3 className="font-display font-bold text-xl text-blue-900 mb-3 group-hover:text-blue-700 transition-colors">{item.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed flex-grow">{item.description}</p>
                    {item.youtube_link && (
                      <a href={item.youtube_link} target="_blank" rel="noopener noreferrer"
                        className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-red-600 hover:text-red-500 transition-colors"
                      >
                        <Play size={14} className="fill-red-600" /> Watch Recording <ExternalLink size={12} />
                      </a>
                    )}
                  </motion.div>
                ))}
              </motion.div>
            ) : null}
          </div>
        </section>
      )}

      {/* ═══ LIFE SCIENCES WING ═══ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, amount:0.3 }} transition={{ duration:0.6 }} className="mb-12">
            <div className="flex flex-wrap gap-2 mb-4">
              {['Flagship Program','Active Research'].map(b => (
                <span key={b} className="px-3 py-1 text-[10px] font-black tracking-widest uppercase rounded-full bg-green-100 border border-green-200 text-green-700">{b}</span>
              ))}
            </div>
            <h2 className="font-display font-black text-4xl sm:text-5xl text-blue-900 tracking-tight">Life Sciences Wing</h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
            <motion.div initial={{ opacity:0, x:-24 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true, amount:0.3 }} transition={{ duration:0.7 }}
              className="lg:col-span-3 space-y-5"
            >
              <p className="text-gray-600 text-base leading-relaxed">
                The Life Sciences Wing is TMS Foundation's dedicated hub for <strong className="text-blue-900">advanced scientific research</strong> encompassing biological sciences, computational chemistry, and medical data sciences.
              </p>
              <p className="text-gray-500 text-base leading-relaxed">
                We unite M.Sc., Ph.D., and postdoctoral researchers with cutting-edge tools to produce <strong className="text-green-700">open research outputs for Bharat's biotech sector</strong>.
              </p>
              <ul className="space-y-3 mt-2">
                {['Open research published to national repositories','Collaboration with CSIR, DBT-affiliated researchers','Hands-on computational biology & cheminformatics training','100% remote, structured mentorship model'].map(item => (
                  <motion.li key={item} initial={{ opacity:0, x:-12 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ duration:0.4 }}
                    className="flex items-start gap-3 text-sm text-gray-600"
                  >
                    <span className="w-5 h-5 rounded-full bg-green-100 border border-green-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="w-2 h-2 rounded-full bg-green-500" />
                    </span>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once:true, amount:0.2 }}
              className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3"
            >
              {researchAreas.map(({ icon, label, cls }) => (
                <motion.div key={label} variants={fadeUp} whileHover={{ x:4, scale:1.02 }}
                  className="flex items-center gap-3 p-3.5 rounded-xl border bg-gray-50 hover:shadow-card transition-all duration-200 group"
                >
                  <div className={`w-9 h-9 rounded-xl border flex items-center justify-center flex-shrink-0 ${cls} group-hover:scale-110 transition-transform`}>{icon}</div>
                  <span className="text-gray-700 text-sm font-medium">{label}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ CAISMD WORKSHOP ═══ */}
      <section className="py-24 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true, amount:0.15 }} transition={{ duration:0.7 }}
            className="rounded-3xl overflow-hidden shadow-card-hover border border-gray-200"
          >
            <div className="relative bg-gradient-to-br from-blue-900 via-indigo-900 to-blue-900 p-10 md:p-12 overflow-hidden">
              <motion.div animate={{ scale:[1,1.15,1] }} transition={{ duration:14, repeat:Infinity }}
                className="absolute top-0 right-0 w-[380px] h-[280px] bg-orange-500/8 blur-[80px] pointer-events-none" />
              <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                <div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {[
                      { l:'FEATURED WORKSHOP', c:'text-orange-300 bg-orange-500/15 border-orange-400/30' },
                      { l:'ARCHIVED · AVAILABLE', c:'text-green-300 bg-green-500/15 border-green-400/30' },
                      { l:'M.Sc / Ph.D', c:'text-blue-300 bg-blue-500/15 border-blue-400/30' },
                    ].map(({ l, c }) => (
                      <span key={l} className={`text-[10px] font-black px-2.5 py-1 rounded-full border tracking-widest uppercase ${c}`}>{l}</span>
                    ))}
                  </div>
                  <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight mb-2">CAiSMD Workshop</h2>
                  <p className="text-blue-200 text-lg font-medium">Computational Applications in Secondary Metabolite Discovery</p>
                  <p className="text-blue-400 text-sm mt-1">Life Sciences · Chemistry · Bioinformatics</p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    {[{k:'Format',v:'Remote · Live + Recorded'},{k:'Duration',v:'8 Weeks'},{k:'Cost',v:'Free · Open Access'},{k:'Certificate',v:'Completion Certificate'}].map(({ k, v }) => (
                      <div key={k} className="flex items-center gap-1.5 px-3 py-1.5 bg-white/8 rounded-lg border border-white/12 text-xs">
                        <span className="text-blue-300 font-semibold">{k}:</span>
                        <span className="text-white">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <motion.a
                  href="https://www.youtube.com/@tmsfoundation"
                  target="_blank" rel="noopener noreferrer"
                  id="youtube-stream-btn"
                  whileHover={{ scale:1.05, y:-2 }} whileTap={{ scale:0.96 }}
                  className="flex-shrink-0 flex items-center gap-3 px-7 py-4 bg-red-600 hover:bg-red-500 text-white font-bold rounded-2xl shadow-xl transition-colors group"
                >
                  <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center">
                    <Play size={14} className="text-red-600 fill-red-600 ml-0.5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold">Access Repository</div>
                    <div className="text-xs text-red-200">YouTube · Free Access</div>
                  </div>
                  <ExternalLink size={14} className="opacity-60 group-hover:opacity-100" />
                </motion.a>
              </div>
            </div>

            <div className="bg-white p-10 md:p-12">
              <div className="flex items-center gap-2 mb-7">
                <Award size={18} className="text-orange-500" />
                <h3 className="font-display font-bold text-lg text-blue-900">Workshop Modules</h3>
              </div>
              <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once:true, amount:0.1 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-9"
              >
                {modules.map(({ c, t, d }) => (
                  <motion.div key={c} variants={fadeUp} whileHover={{ y:-4, scale:1.01 }}
                    className="p-5 rounded-2xl bg-gray-50 border border-gray-200 hover:border-blue-300 hover:bg-blue-50 hover:shadow-card transition-all duration-200 group"
                  >
                    <div className="text-[10px] font-black text-orange-500 tracking-widest mb-2">{c}</div>
                    <h4 className="font-display font-semibold text-blue-900 text-sm mb-2 group-hover:text-blue-700">{t}</h4>
                    <p className="text-gray-500 text-xs leading-relaxed">{d}</p>
                  </motion.div>
                ))}
              </motion.div>
              <motion.div whileHover={{ scale:1.03 }} whileTap={{ scale:0.97 }} className="inline-block">
                <Link to="/internships"
                  className="inline-flex items-center gap-2 px-7 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold rounded-xl shadow-md hover:from-orange-400 hover:to-orange-500 transition-colors"
                >
                  Apply for Life Sciences Internship <ArrowRight size={14} />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══ OTHER WINGS ═══ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, amount:0.4 }} transition={{ duration:0.6 }} className="text-center mb-14">
            <h2 className="font-display font-black text-4xl text-blue-900 tracking-tight">Other Wings &amp; Programs</h2>
            <p className="mt-3 text-gray-500 text-lg">National impact across law, business, and technology.</p>
          </motion.div>
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once:true, amount:0.2 }} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherWings.map(({ e, title, desc, tag, bg }) => (
              <motion.div key={title} variants={fadeUp} whileHover={{ y:-8, scale:1.02 }} transition={{ type:'spring', stiffness:250 }}
                className={`p-8 rounded-3xl border ${bg} hover:shadow-card-hover transition-shadow duration-300 group`}
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="text-3xl group-hover:scale-125 transition-transform duration-300">{e}</span>
                  <span className="text-[10px] font-black px-2.5 py-1 rounded-full bg-white/80 border border-gray-200 text-gray-500 tracking-widest uppercase">{tag}</span>
                </div>
                <h3 className="font-display font-bold text-xl text-blue-900 mb-3">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{desc}</p>
                <Link to="/internships" className="inline-flex items-center gap-1 text-sm font-semibold text-blue-800 hover:text-orange-500 transition-colors group-hover:gap-2">
                  Learn more <ChevronRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  )
}
