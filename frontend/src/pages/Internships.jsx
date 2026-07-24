import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Code2, Scale, BarChart3, Users, Clock, MapPin, ExternalLink, Rocket, Award, Shield, Globe, Check, ArrowRight, AlertCircle, RefreshCw } from 'lucide-react'
import api from '../api/client'
import { RoleCardSkeleton } from '../components/UI/SkeletonLoader'
import Meta from '../components/SEO/Meta'

/* ─── Animation tokens ──────────────────────────────────────────────────────── */
const fadeUp  = { hidden:{ opacity:0, y:24 }, show:{ opacity:1, y:0, transition:{ duration:0.6, ease:[0.22,1,0.36,1] } } }
const stagger = { hidden:{}, show:{ transition:{ staggerChildren:0.12 } } }

/* ─── Department → visual styles mapping ────────────────────────────────────── */
const DEPT_STYLES = {
  Technology:    { icon:<Code2 size={24}/>,    deptCls:'text-blue-600 bg-blue-100 border-blue-200',    border:'border-blue-100',   bg:'from-blue-50/50 to-indigo-50/50',   iconBg:'bg-blue-100 border-blue-200 text-blue-600'   },
  Legal:         { icon:<Scale size={24}/>,    deptCls:'text-amber-600 bg-amber-100 border-amber-200', border:'border-amber-100',  bg:'from-amber-50/50 to-orange-50/50',  iconBg:'bg-amber-100 border-amber-200 text-amber-600' },
  Analytics:     { icon:<BarChart3 size={24}/>,deptCls:'text-green-600 bg-green-100 border-green-200', border:'border-green-100',  bg:'from-green-50/50 to-teal-50/50',    iconBg:'bg-green-100 border-green-200 text-green-600' },
  Operations:    { icon:<Users size={24}/>,    deptCls:'text-purple-600 bg-purple-100 border-purple-200',border:'border-purple-100',bg:'from-purple-50/50 to-violet-50/50',iconBg:'bg-purple-100 border-purple-200 text-purple-600'},
  'Life Sciences':{ icon:<Globe size={24}/>,   deptCls:'text-teal-600 bg-teal-100 border-teal-200',    border:'border-teal-100',   bg:'from-teal-50/50 to-green-50/50',    iconBg:'bg-teal-100 border-teal-200 text-teal-600'   },
  Media:         { icon:<Award size={24}/>,    deptCls:'text-pink-600 bg-pink-100 border-pink-200',    border:'border-pink-100',   bg:'from-pink-50/50 to-rose-50/50',     iconBg:'bg-pink-100 border-pink-200 text-pink-600'   },
  Other:         { icon:<Shield size={24}/>,   deptCls:'text-gray-600 bg-gray-100 border-gray-200',    border:'border-gray-100',   bg:'from-gray-50/50 to-slate-50/50',    iconBg:'bg-gray-100 border-gray-200 text-gray-600'   },
}

/* ─── Static fallback data (shown when API is empty or unreachable) ────────── */
const FALLBACK_ROLES = [
  { id:'web-dev', department:'Technology', department_display:'Technology', title:'Web Development', description:'Build and maintain BharatYuva\'s open-source platforms and data portals. Work with React.js on the frontend and Django REST Framework on the backend.', requirements_list:['React.js','Django','REST APIs','PostgreSQL','Tailwind CSS','Git'], aicte_link:'https://internship.aicte-india.org', internshala_link:'https://internshala.com', duration_months:6, is_open:true },
  { id:'legal',   department:'Legal',      department_display:'Legal',      title:'Legal Research',  description:'Research Indian NGO regulatory frameworks — 80G, 12A, FCRA regulations, and governance best practices. Produce open legal briefs for civil society.', requirements_list:['NGO Laws','80G/12A','FCRA','Contract Review','Legal Writing','CSR Policy'], aicte_link:'https://internship.aicte-india.org', internshala_link:'https://internshala.com', duration_months:6, is_open:true },
  { id:'biz',     department:'Analytics',  department_display:'Analytics',  title:'Business Research',description:'Conduct quantitative research on India\'s development indicators. Build BI dashboards and open datasets for policymakers and welfare organizations.', requirements_list:['Data Analysis','Power BI','Python / Pandas','Market Research','Excel','Statistics'], aicte_link:'https://internship.aicte-india.org', internshala_link:'https://internshala.com', duration_months:6, is_open:true },
  { id:'hr',      department:'Operations', department_display:'Operations',  title:'Human Resources',  description:'Streamline intern onboarding, automate HR workflows using Notion and Google Workspace, and manage the operational backbone that enables BharatYuva to scale.', requirements_list:['HR Automation','Notion','Google Workspace','Recruitment','Policy Writing','Data Mgmt'], aicte_link:'https://internship.aicte-india.org', internshala_link:'https://internshala.com', duration_months:6, is_open:true },
]

const benefits = [
  { icon:<Award size={16}/>,  text:'AICTE-recognized certificate' },
  { icon:<Globe size={16}/>,  text:'100% remote across India' },
  { icon:<Clock size={16}/>,  text:'6-month structured program' },
  { icon:<Shield size={16}/>, text:'Listed on Internshala' },
  { icon:<Check size={16}/>,  text:'Real portfolio outputs' },
  { icon:<Users size={16}/>,  text:'National mentor network' },
]

const steps = [
  { n:'01', t:'Browse Openings',      d:'Visit Internshala or the AICTE Student Portal and search "TMS Foundation" or "BharatYuva".' },
  { n:'02', t:'Submit Application',   d:'Apply with your resume and a brief statement — why you want to contribute to open Bharat development.' },
  { n:'03', t:'Domain Task',          d:'Shortlisted candidates receive a brief domain task. No prior experience required — just curiosity.' },
  { n:'04', t:'Onboard & Contribute', d:'Selected interns receive full onboarding, mentorship, and task assignments. Start building for Bharat!' },
]

export default function Internships() {
  const [roles,   setRoles]   = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  useEffect(() => {
    let cancelled = false
    const fetchRoles = async () => {
      try {
        setLoading(true)
        setError(null)
        const { data } = await api.get('/internships/')
        if (!cancelled) {
          // Use API data if available, fall back to static
          setRoles(data.results?.length ? data.results : FALLBACK_ROLES)
        }
      } catch (err) {
        if (!cancelled) {
          setError('Could not load roles from the server.')
          setRoles(FALLBACK_ROLES) // always show content even on error
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    fetchRoles()
    return () => { cancelled = true }
  }, [])

  const handleRetry = () => {
    setRoles([])
    setLoading(true)
    setError(null)
    api.get('/internships/')
      .then(({ data }) => setRoles(data.results?.length ? data.results : FALLBACK_ROLES))
      .catch(() => { setError('Still unreachable.'); setRoles(FALLBACK_ROLES) })
      .finally(() => setLoading(false))
  }

  return (
    <div className="overflow-x-hidden bg-white">
      <Meta
        title="Internships"
        description="6-month AICTE-recognised virtual internships in Technology, Legal, Business Research, and more. Build real skills, produce open outputs, contribute to national development."
      />

      {/* ═══ HERO ═══ */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 py-24 overflow-hidden">
        <motion.div animate={{ scale:[1,1.2,1], x:[0,20,0] }} transition={{ duration:12, repeat:Infinity }}
          className="absolute -top-16 right-16 w-80 h-80 rounded-full bg-orange-400/12 blur-[70px] pointer-events-none" />
        <motion.div animate={{ scale:[1,1.12,1], y:[0,20,0] }} transition={{ duration:9, repeat:Infinity, delay:3 }}
          className="absolute bottom-0 left-10 w-64 h-64 rounded-full bg-green-300/10 blur-[60px] pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />

        <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.7 }}
          className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-orange-500/20 border border-orange-400/30 text-orange-300 text-xs font-bold tracking-widest uppercase mb-6">Career Opportunities</span>
          <h1 className="font-display font-black text-5xl sm:text-6xl text-white tracking-tight leading-[1.05]">
            Virtual <span className="text-gradient-saffron">Internships</span><br />for Bharat's Youth
          </h1>
          <p className="mt-6 text-blue-100/80 text-xl max-w-2xl mx-auto leading-relaxed">
            Six-month remote internships via the AICTE portal and Internshala. Build real skills, produce open outputs, contribute to national development.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            {[
              { href:'https://internshala.com', label:'Apply on Internshala', primary:true },
              { href:'https://internship.aicte-india.org', label:'AICTE Portal', primary:false },
            ].map(({ href, label, primary }) => (
              <motion.a key={href} href={href} target="_blank" rel="noopener noreferrer"
                whileHover={{ scale:1.05, y:-2 }} whileTap={{ scale:0.96 }}
                className={`inline-flex items-center gap-2 px-7 py-3.5 font-bold text-sm rounded-xl transition-all duration-200 ${
                  primary
                    ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-glow-orange hover:from-orange-400 hover:to-orange-500'
                    : 'bg-white/10 border border-white/25 text-white hover:bg-white/18 backdrop-blur-sm'
                }`}
              >
                {primary && <Rocket size={16} />} {label} <ExternalLink size={13} />
              </motion.a>
            ))}
          </div>
        </motion.div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* ═══ BENEFITS ═══ */}
      <section className="py-14 bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once:true, amount:0.4 }}
            className="grid grid-cols-2 sm:grid-cols-3 gap-4"
          >
            {benefits.map(({ icon, text }) => (
              <motion.div key={text} variants={fadeUp} whileHover={{ y:-4, scale:1.02 }}
                className="flex items-center gap-3 p-4 rounded-2xl bg-gray-50 border border-gray-200 hover:bg-orange-50 hover:border-orange-200 hover:shadow-card transition-all duration-200 group"
              >
                <div className="w-9 h-9 rounded-xl bg-orange-100 border border-orange-200 flex items-center justify-center text-orange-600 group-hover:scale-110 transition-transform">{icon}</div>
                <span className="text-gray-700 text-sm font-medium">{text}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══ ROLES DASHBOARD ═══ */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, amount:0.4 }} transition={{ duration:0.6 }} className="mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 text-orange-600 text-xs font-bold tracking-widest uppercase mb-4">Open Roles</span>
            <h2 className="font-display font-black text-4xl sm:text-5xl text-blue-900 tracking-tight">Available Internship Tracks</h2>
            <p className="mt-3 text-gray-500 text-lg max-w-xl">Choose your domain. Every track produces open outputs that contribute to national development.</p>
          </motion.div>

          {/* ── Error banner (non-blocking — still shows fallback data) ── */}
          {error && (
            <div className="mb-6 flex items-center gap-3 px-4 py-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 text-sm">
              <AlertCircle size={16} className="flex-shrink-0" />
              <span>Showing cached data — {error}</span>
              <button onClick={handleRetry} className="ml-auto flex items-center gap-1 font-semibold hover:text-amber-900 transition-colors">
                <RefreshCw size={13} /> Retry
              </button>
            </div>
          )}

          {/* ── Skeleton grid while loading ── */}
          {loading ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map(i => <RoleCardSkeleton key={i} />)}
            </div>
          ) : (
            <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once:true, amount:0.1 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
            >
              {roles.map((role) => {
                const styles = DEPT_STYLES[role.department] || DEPT_STYLES.Other
                const skills = role.requirements_list || (typeof role.requirements === 'string'
                  ? role.requirements.split(',').map(s => s.trim()).filter(Boolean)
                  : [])
                return (
                  <motion.div key={role.id || role.title} id={`role-${role.id}`} variants={fadeUp}
                    whileHover={{ y:-6, scale:1.01 }} transition={{ type:'spring', stiffness:250 }}
                    className={`group flex flex-col p-8 rounded-3xl bg-gradient-to-b ${styles.bg} border ${styles.border} hover:shadow-card-hover transition-shadow duration-300`}
                  >
                    {/* Card header */}
                    <div className="flex items-start justify-between mb-5">
                      <div className="flex items-center gap-4">
                        <motion.div whileHover={{ rotate:8, scale:1.1 }}
                          className={`w-12 h-12 rounded-2xl border flex items-center justify-center flex-shrink-0 ${styles.iconBg}`}
                        >
                          {styles.icon}
                        </motion.div>
                        <div>
                          <h3 className="font-display font-bold text-lg text-blue-900 leading-tight">{role.title}</h3>
                          <p className="text-gray-500 text-sm">{role.department_display || role.department}</p>
                        </div>
                      </div>
                      <span className={`text-[10px] font-black px-2.5 py-1 rounded-full border tracking-widest uppercase flex-shrink-0 ml-2 ${styles.deptCls}`}>{role.department}</span>
                    </div>

                    {/* Status */}
                    <div className="flex items-center gap-2 mb-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full text-green-700 bg-green-100 border border-green-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" /> {role.is_open ? 'Open' : 'Closed'}
                      </span>
                      <span className="text-gray-400 text-xs">· Applications Via AICTE Portal</span>
                    </div>

                    <p className="text-gray-600 text-sm leading-relaxed mb-5 flex-grow">{role.description}</p>

                    {/* Skills */}
                    {skills.length > 0 && (
                      <div className="mb-6">
                        <p className="text-[10px] font-black text-gray-400 tracking-widest uppercase mb-2.5">Prerequisites</p>
                        <div className="flex flex-wrap gap-2">
                          {skills.map(s => (
                            <span key={s} className="text-xs px-2.5 py-1 rounded-lg bg-white border border-gray-200 text-gray-600 font-medium hover:border-orange-300 hover:text-orange-600 transition-colors cursor-default">{s}</span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-5 border-t border-gray-200/80">
                      <div className="flex items-center gap-4 text-xs text-gray-400">
                        <span className="flex items-center gap-1"><Clock size={11} /> {role.duration_months || 6} Months</span>
                        <span className="flex items-center gap-1"><MapPin size={11} /> Remote</span>
                      </div>
                      <a href={role.internshala_link || 'https://internshala.com'} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-800 hover:text-orange-500 transition-colors group-hover:gap-2.5"
                      >
                        Apply <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                      </a>
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>
          )}
        </div>
      </section>

      {/* ═══ APPLICATION TIMELINE ═══ */}
      <section className="py-24 bg-white border-y border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, amount:0.4 }} transition={{ duration:0.6 }} className="text-center mb-14">
            <h2 className="font-display font-black text-4xl text-blue-900 tracking-tight">How to Apply</h2>
          </motion.div>
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once:true, amount:0.2 }} className="space-y-6">
            {steps.map(({ n, t, d }, i) => (
              <motion.div key={n} variants={fadeUp} className="flex gap-6 items-start group">
                <motion.div whileHover={{ scale:1.12, rotate:3 }}
                  className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-glow-orange"
                >
                  <span className="font-display font-black text-white text-lg">{n}</span>
                </motion.div>
                <div className={`flex-grow pt-3 pb-6 ${i < steps.length - 1 ? 'border-b border-gray-100' : ''}`}>
                  <h3 className="font-display font-bold text-blue-900 mb-1.5 group-hover:text-orange-500 transition-colors">{t}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{d}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══ FINAL CTA ═══ */}
      <section className="py-20 bg-gradient-to-r from-orange-50 via-amber-50 to-orange-50">
        <motion.div initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, amount:0.5 }} transition={{ duration:0.65 }}
          className="max-w-3xl mx-auto px-4 text-center"
        >
          <div className="text-5xl mb-5">🇮🇳</div>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-blue-900 tracking-tight mb-4">Ready to Work for Bharat?</h2>
          <p className="text-gray-600 text-lg mb-10">Your 6 months here = real skills + national portfolio + open impact for India.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {[
              { href:'https://internshala.com',            label:'Apply on Internshala',  primary:true  },
              { href:'https://internship.aicte-india.org', label:'AICTE Student Portal',  primary:false },
            ].map(({ href, label, primary }) => (
              <motion.a key={href} href={href} target="_blank" rel="noopener noreferrer"
                whileHover={{ scale:1.05, y:-2 }} whileTap={{ scale:0.97 }}
                className={`inline-flex items-center gap-2 px-8 py-4 font-black text-base rounded-2xl transition-all duration-200 ${
                  primary
                    ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-glow-orange hover:from-orange-400 hover:to-orange-500'
                    : 'bg-blue-900 text-white hover:bg-blue-800'
                }`}
              >
                {primary && <Rocket size={18} />} {label}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  )
}
