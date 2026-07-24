import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink, Mail, Phone, Zap, Rocket, BookOpen, Users, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import api from '../../api/client'

const drawerVariants = {
  hidden: { x: '100%', opacity: 0.6 },
  show:   { x: '0%',   opacity: 1,    transition: { type: 'spring', stiffness: 300, damping: 35 } },
  exit:   { x: '100%', opacity: 0,    transition: { duration: 0.22, ease: 'easeIn' } },
}
const backdropVariants = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { duration: 0.2 } },
  exit:   { opacity: 0, transition: { duration: 0.18 } },
}

const applyLinks = [
  { href: 'https://internshala.com',            icon:<Rocket size={16}/>,      label:'Apply on Internshala',  badge:'Open Now'    },
  { href: 'https://internship.aicte-india.org', icon:<ExternalLink size={16}/>, label:'AICTE Student Portal', badge:'Recognized'  },
]

const EMPTY_FORM = { name: '', email: '', message: '' }

export default function ActionDrawer({ open, onClose }) {
  /* ── Contact form state ── */
  const [form,        setForm]        = useState(EMPTY_FORM)
  const [isSubmitting,setIsSubmitting]= useState(false)
  const [success,     setSuccess]     = useState(false)
  const [formError,   setFormError]   = useState(null)

  /* ── Newsletter state ── */
  const [nlEmail,     setNlEmail]     = useState('')
  const [nlSubmitting,setNlSubmitting]= useState(false)
  const [nlSuccess,   setNlSuccess]   = useState(false)
  const [nlError,     setNlError]     = useState(null)

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleContactSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      setFormError('Please fill in all fields.')
      return
    }
    setIsSubmitting(true)
    setFormError(null)
    try {
      await api.post('/contact/', form)
      setSuccess(true)
      setForm(EMPTY_FORM)
    } catch (err) {
      setFormError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleNlSubmit = async (e) => {
    e.preventDefault()
    if (!nlEmail) return
    setNlSubmitting(true)
    setNlError(null)
    try {
      await api.post('/newsletter/', { email: nlEmail })
      setNlSuccess(true)
      setNlEmail('')
    } catch (err) {
      setNlError(err.message || 'Subscription failed.')
    } finally {
      setNlSubmitting(false)
    }
  }

  const handleClose = () => {
    onClose()
    // Delay reset so the exit animation plays fully
    setTimeout(() => { setSuccess(false); setFormError(null); setNlSuccess(false); setNlError(null) }, 400)
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="drawer-backdrop"
            variants={backdropVariants} initial="hidden" animate="show" exit="exit"
            onClick={handleClose}
            className="fixed inset-0 z-[80] bg-slate-900/50 backdrop-blur-sm"
          />

          {/* Panel */}
          <motion.aside
            key="drawer-panel"
            variants={drawerVariants} initial="hidden" animate="show" exit="exit"
            className="fixed top-0 right-0 bottom-0 z-[81] w-full max-w-sm bg-white shadow-2xl flex flex-col overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center">
                  <span className="font-display font-black text-white text-xs">BY</span>
                </div>
                <div>
                  <p className="font-display font-bold text-blue-900 text-sm leading-none">Join BharatYuva</p>
                  <p className="text-[10px] text-gray-400 mt-0.5 tracking-wide">TMS Foundation</p>
                </div>
              </div>
              <button onClick={handleClose} className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-all">
                <X size={18} />
              </button>
            </div>

            {/* Hero gradient */}
            <div className="px-6 py-6 bg-gradient-to-br from-blue-900 to-indigo-900 relative overflow-hidden">
              <motion.div animate={{ scale:[1,1.15,1] }} transition={{ duration:10, repeat:Infinity }}
                className="absolute top-0 right-0 w-48 h-48 rounded-full bg-orange-400/12 blur-[50px] pointer-events-none" />
              <div className="relative">
                <p className="text-orange-300 text-[10px] font-black tracking-widest uppercase mb-2">Ready to contribute?</p>
                <h2 className="font-display font-black text-2xl text-white leading-snug mb-3">
                  India's growth needs <span className="text-orange-400">you</span>.
                </h2>
                <p className="text-blue-200/80 text-sm leading-relaxed">
                  6-month virtual internships. Open tasks. Real national impact — freely shared with Bharat.
                </p>
              </div>
            </div>

            {/* Apply links */}
            <div className="px-6 py-5 space-y-3">
              <p className="text-[10px] font-black text-gray-400 tracking-widest uppercase mb-1">Apply Now</p>
              {applyLinks.map(({ href, icon, label, badge }) => (
                <motion.a
                  key={href} href={href} target="_blank" rel="noopener noreferrer"
                  whileHover={{ x: 4 }} transition={{ type:'spring', stiffness:300 }}
                  className="flex items-center gap-4 p-4 rounded-2xl border border-gray-200 bg-gray-50 hover:bg-orange-50 hover:border-orange-200 transition-all duration-200 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-orange-100 border border-orange-200 text-orange-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    {icon}
                  </div>
                  <div className="flex-grow">
                    <p className="text-sm font-semibold text-blue-900 group-hover:text-orange-600 transition-colors">{label}</p>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-100 border border-green-200 text-green-700">{badge}</span>
                  </div>
                  <ExternalLink size={14} className="text-gray-300 group-hover:text-orange-400 flex-shrink-0" />
                </motion.a>
              ))}
            </div>

            <div className="px-6"><div className="border-t border-gray-100" /></div>

            {/* ── Contact Form ─────────────────────────────────────────────── */}
            <div className="px-6 py-5">
              <p className="text-[10px] font-black text-gray-400 tracking-widest uppercase mb-3">Send a Message</p>

              {/* Success state */}
              <AnimatePresence mode="wait">
                {success ? (
                  <motion.div key="success"
                    initial={{ opacity:0, scale:0.95 }} animate={{ opacity:1, scale:1 }} exit={{ opacity:0 }}
                    className="flex flex-col items-center text-center gap-3 py-6 px-4 rounded-2xl bg-green-50 border border-green-200"
                  >
                    <CheckCircle size={32} className="text-green-500" />
                    <p className="font-display font-bold text-green-800 text-sm">Thank you for reaching out to TMS Foundation!</p>
                    <p className="text-green-600 text-xs">We'll respond within 48 hours.</p>
                    <button onClick={() => setSuccess(false)}
                      className="mt-1 text-xs font-semibold text-green-700 underline hover:text-green-900 transition-colors"
                    >Send another message</button>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={handleContactSubmit} className="space-y-3">
                    <input
                      name="name" type="text" value={form.name} onChange={handleChange}
                      placeholder="Your name" required
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-blue-400 transition-colors"
                    />
                    <input
                      name="email" type="email" value={form.email} onChange={handleChange}
                      placeholder="your@email.com" required
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-blue-400 transition-colors"
                    />
                    <textarea
                      name="message" value={form.message} onChange={handleChange}
                      placeholder="How would you like to contribute?" required rows={3}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-blue-400 transition-colors resize-none"
                    />

                    {formError && (
                      <div className="flex items-center gap-2 text-xs text-red-600 bg-red-50 border border-red-200 px-3 py-2 rounded-xl">
                        <AlertCircle size={13} />{formError}
                      </div>
                    )}

                    <motion.button type="submit" disabled={isSubmitting}
                      whileHover={{ scale: isSubmitting ? 1 : 1.02 }} whileTap={{ scale: 0.97 }}
                      className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-800 to-blue-900 hover:from-blue-700 hover:to-blue-800 text-white font-bold text-sm rounded-xl transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <><Loader2 size={15} className="animate-spin" /> Sending...</>
                      ) : (
                        <><Send size={14} /> Send Message</>
                      )}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            <div className="px-6"><div className="border-t border-gray-100" /></div>

            {/* Quick links */}
            <div className="px-6 py-5 space-y-2">
              <p className="text-[10px] font-black text-gray-400 tracking-widest uppercase mb-3">Explore First</p>
              {[
                { icon:<BookOpen size={15}/>, label:'Our Mission',    sub:'Open Bharat philosophy',      to:'/mission'     },
                { icon:<Zap size={15}/>,      label:'Initiatives',    sub:'Life Sciences, CAiSMD & more', to:'/initiatives' },
                { icon:<Users size={15}/>,    label:'All Open Roles', sub:'4 departments hiring',        to:'/internships' },
              ].map(({ icon, label, sub, to }) => (
                <Link key={label} to={to} onClick={handleClose} className="flex items-center gap-3 py-2.5 group">
                  <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 group-hover:bg-blue-100 group-hover:text-blue-700 transition-colors flex-shrink-0">
                    {icon}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800 group-hover:text-blue-900 transition-colors">{label}</p>
                    <p className="text-xs text-gray-400">{sub}</p>
                  </div>
                </Link>
              ))}
            </div>

            {/* ── Newsletter ───────────────────────────────────────────────── */}
            <div className="px-6 py-5 bg-gray-50 border-t border-gray-100">
              <p className="text-[10px] font-black text-gray-400 tracking-widest uppercase mb-3">Stay Updated</p>
              <p className="text-xs text-gray-500 mb-3">Get notified about new workshops and cohorts.</p>

              {nlSuccess ? (
                <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }}
                  className="flex items-center gap-2 text-xs text-green-700 bg-green-50 border border-green-200 px-3 py-2.5 rounded-xl"
                >
                  <CheckCircle size={14} /> Subscribed! You'll hear from us soon.
                </motion.div>
              ) : (
                <form onSubmit={handleNlSubmit} className="flex gap-2">
                  <input type="email" value={nlEmail} onChange={e => setNlEmail(e.target.value)}
                    placeholder="your@email.com" required
                    className="flex-grow px-3.5 py-2.5 text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-orange-400 transition-colors"
                  />
                  <motion.button type="submit" disabled={nlSubmitting}
                    whileHover={{ scale: nlSubmitting ? 1 : 1.05 }} whileTap={{ scale: 0.97 }}
                    className="px-4 py-2.5 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-bold text-sm rounded-xl disabled:opacity-60"
                  >
                    {nlSubmitting ? <Loader2 size={14} className="animate-spin" /> : <Zap size={14} className="fill-white" />}
                  </motion.button>
                </form>
              )}
              {nlError && (
                <p className="mt-2 text-xs text-red-500">{nlError}</p>
              )}
            </div>

            {/* Contact footer */}
            <div className="px-6 py-4 mt-auto border-t border-gray-100">
              <div className="flex items-center justify-between text-xs text-gray-400">
                <a href="mailto:info@tmsfoundation.in" className="flex items-center gap-1.5 hover:text-orange-500 transition-colors">
                  <Mail size={11} /> info@tmsfoundation.in
                </a>
                <span className="flex items-center gap-1.5"><Phone size={11} /> Pan-India · Remote</span>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
