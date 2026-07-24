import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, MapPin, ExternalLink, Heart, ArrowRight, Zap, CheckCircle, Loader2 } from 'lucide-react'
import api from '../api/client'

const navLinks = [
  { to:'/',            label:'Home'        },
  { to:'/mission',     label:'Our Mission' },
  { to:'/initiatives', label:'Initiatives' },
  { to:'/internships', label:'Internships' },
]

const stagger = { hidden:{}, show:{ transition:{ staggerChildren: 0.08 } } }
const fadeUp  = { hidden:{ opacity:0, y:16 }, show:{ opacity:1, y:0, transition:{ duration:0.5 } } }

export default function Footer() {
  const [email,       setEmail]       = useState('')
  const [submitting,  setSubmitting]  = useState(false)
  const [success,     setSuccess]     = useState(false)
  const [error,       setError]       = useState(null)

  const handleSubscribe = async (e) => {
    e.preventDefault()
    if (!email) return
    setSubmitting(true)
    setError(null)
    try {
      await api.post('/newsletter/', { email })
      setSuccess(true)
      setEmail('')
    } catch (err) {
      // DRF returns a readable message via our interceptor
      setError(err.message || 'Subscription failed. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <footer className="bg-blue-900 text-white overflow-hidden">
      {/* Accent top bar */}
      <div className="h-1 w-full bg-gradient-to-r from-orange-400 via-orange-500 to-orange-400" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <motion.div
          variants={stagger} initial="hidden" whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12"
        >
          {/* Brand */}
          <motion.div variants={fadeUp} className="space-y-4">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center shadow-glow-orange">
                <span className="font-display font-black text-white text-sm">BY</span>
              </div>
              <div>
                <p className="font-display font-bold text-white text-[16px] leading-none group-hover:text-orange-300 transition-colors">BharatYuva</p>
                <p className="text-[10px] text-blue-300 tracking-widest uppercase mt-0.5">TMS Foundation</p>
              </div>
            </Link>
            <p className="text-blue-200 text-sm leading-relaxed">
              Tarunavadaanenasaha Muktbharatonnayana Samstha — igniting youth potential for open Bharat development.
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-orange-300">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Open Collaboration Active
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div variants={fadeUp}>
            <h4 className="font-display font-semibold text-white text-xs tracking-widest uppercase mb-5">Navigation</h4>
            <ul className="space-y-2.5">
              {navLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-blue-200 hover:text-orange-300 text-sm transition-colors duration-200 flex items-center gap-1.5 group">
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-200 -translate-x-1" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Apply */}
          <motion.div variants={fadeUp}>
            <h4 className="font-display font-semibold text-white text-xs tracking-widest uppercase mb-5">Apply</h4>
            <ul className="space-y-2.5">
              {[
                { href:'https://internshala.com',            label:'Apply on Internshala' },
                { href:'https://internship.aicte-india.org', label:'AICTE Portal' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <a href={href} target="_blank" rel="noopener noreferrer"
                    className="text-blue-200 hover:text-orange-300 text-sm transition-colors flex items-center gap-1.5 group"
                  >
                    <ExternalLink size={11} className="opacity-50 group-hover:opacity-100 flex-shrink-0" />
                    {label}
                  </a>
                </li>
              ))}
              <li className="flex items-start gap-1.5 text-sm text-blue-300 mt-3">
                <MapPin size={12} className="text-orange-400 flex-shrink-0 mt-0.5" />
                Pan-India · Remote-First
              </li>
              <li>
                <a href="mailto:info@tmsfoundation.in" className="flex items-center gap-1.5 text-blue-200 hover:text-orange-300 text-sm transition-colors group">
                  <Mail size={11} className="opacity-50 group-hover:opacity-100 flex-shrink-0" />
                  info@tmsfoundation.in
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div variants={fadeUp}>
            <h4 className="font-display font-semibold text-white text-xs tracking-widest uppercase mb-5">Stay Updated</h4>
            <p className="text-blue-200 text-sm mb-4 leading-relaxed">Get notified about new workshops and internship cohorts.</p>

            <AnimatePresence mode="wait">
              {success ? (
                <motion.div key="nl-success"
                  initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
                  className="flex items-start gap-2.5 px-4 py-3 rounded-xl bg-green-500/15 border border-green-400/30 text-green-300 text-sm"
                >
                  <CheckCircle size={16} className="flex-shrink-0 mt-0.5" />
                  <span>You're subscribed! Expect updates on new workshops and cohorts.</span>
                </motion.div>
              ) : (
                <motion.form key="nl-form" onSubmit={handleSubscribe} className="space-y-2.5">
                  <input
                    type="email" value={email} onChange={e => setEmail(e.target.value)}
                    placeholder="your@email.com" required
                    className="w-full px-3.5 py-2.5 bg-white/10 border border-white/15 rounded-xl text-sm text-white placeholder-blue-300 focus:outline-none focus:border-orange-400/60 focus:bg-white/15 transition-all"
                  />
                  <motion.button
                    type="submit" disabled={submitting}
                    whileHover={{ scale: submitting ? 1 : 1.03 }} whileTap={{ scale: 0.97 }}
                    className="w-full flex items-center justify-center gap-1.5 px-4 py-2.5 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-400 hover:to-orange-500 text-white font-bold text-sm rounded-xl transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {submitting
                      ? <><Loader2 size={14} className="animate-spin" /> Subscribing...</>
                      : <><Zap size={13} className="fill-white" /> Subscribe</>
                    }
                  </motion.button>

                  {error && (
                    <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }}
                      className="text-xs text-red-300 mt-1"
                    >
                      {error}
                    </motion.p>
                  )}
                </motion.form>
              )}
            </AnimatePresence>

            {/* Trust badges */}
            <div className="mt-5 flex flex-wrap gap-2">
              {['AICTE', '80G', '12A', 'NGO Darpan'].map(b => (
                <span key={b} className="text-[10px] px-2.5 py-1 rounded-full bg-white/8 border border-white/12 text-blue-200 font-semibold tracking-wide">{b}</span>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-blue-300 text-xs">© 2026 TMS Foundation. Built with Open Collaboration.</p>
          <p className="text-blue-400 text-xs flex items-center gap-1">
            Made with <Heart size={11} className="text-orange-400 fill-orange-400" /> for Bharat
          </p>
        </div>
      </div>
    </footer>
  )
}
