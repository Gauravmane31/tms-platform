import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle, Loader2, Upload } from 'lucide-react'
import api from '../../api/client'

const modalVariants = {
  hidden: { opacity:0, scale:0.95, y:20 },
  visible: { opacity:1, scale:1, y:0, transition: { type:'spring', damping:25, stiffness:300 } },
  exit: { opacity:0, scale:0.95, y:20, transition: { duration:0.2 } }
}

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 }
}

export default function RegistrationModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    academic_level: 'M.Sc',
    presentation_type: 'None',
  })
  const [file, setFile] = useState(null)
  
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(false)

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })
  const handleFileChange = (e) => setFile(e.target.files[0])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    
    const payload = new FormData()
    const nameParts = formData.full_name.trim().split(' ')
    const firstName = nameParts[0] || 'Unknown'
    const lastName = nameParts.slice(1).join(' ') || 'Unknown'
    
    payload.append('first_name', firstName)
    payload.append('last_name', lastName)
    payload.append('email', formData.email)
    payload.append('position', formData.academic_level)
    payload.append('comments', `Presentation Type: ${formData.presentation_type}`)
    if (file) {
      payload.append('abstract_upload', file)
    }

    try {
      await api.post('/caismd/register/', payload)
      setSuccess(true)
    } catch (err) {
      setError(err.message || 'Registration failed. Please check your details.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            variants={overlayVariants} initial="hidden" animate="visible" exit="exit"
            className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"
            onClick={onClose}
          />
          
          <motion.div 
            variants={modalVariants} initial="hidden" animate="visible" exit="exit"
            className="relative w-full max-w-lg bg-slate-800 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-700 bg-slate-800/50">
              <div>
                <h3 className="font-display font-bold text-xl text-white">Register for CAiSMD '24</h3>
                <p className="text-sm text-slate-400 mt-1">Join the Computational Discovery Workshop</p>
              </div>
              <button 
                onClick={onClose}
                className="p-2 rounded-full hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6">
              <AnimatePresence mode="wait">
                {success ? (
                  <motion.div 
                    key="success"
                    initial={{ opacity:0, scale:0.9 }} animate={{ opacity:1, scale:1 }}
                    className="flex flex-col items-center justify-center py-10 text-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mb-6">
                      <CheckCircle size={32} className="text-emerald-400" />
                    </div>
                    <h4 className="font-display font-bold text-2xl text-white mb-2">Registration Complete!</h4>
                    <p className="text-slate-400 mb-8 max-w-xs">
                      We've successfully received your registration details. We will email you the next steps shortly.
                    </p>
                    <button 
                      onClick={onClose}
                      className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-xl transition-colors"
                    >
                      Close Window
                    </button>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={handleSubmit} className="space-y-5" exit={{ opacity:0, y:-10 }}>
                    
                    <div className="grid grid-cols-1 gap-5">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Full Name</label>
                        <input required type="text" name="full_name" value={formData.full_name} onChange={handleChange} 
                          className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-medium"
                          placeholder="Dr. Jane Doe"
                        />
                      </div>
                      
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Email Address</label>
                        <input required type="email" name="email" value={formData.email} onChange={handleChange} 
                          className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-medium"
                          placeholder="jane@university.edu"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Academic Level</label>
                        <select name="academic_level" value={formData.academic_level} onChange={handleChange}
                          className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-medium appearance-none"
                        >
                          <option value="M.Sc">M.Sc Student</option>
                          <option value="Ph.D">Ph.D Scholar</option>
                          <option value="Postdoc">Postdoctoral</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Presentation</label>
                        <select name="presentation_type" value={formData.presentation_type} onChange={handleChange}
                          className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all font-medium appearance-none"
                        >
                          <option value="None">Attending Only</option>
                          <option value="Oral">Oral Presentation</option>
                          <option value="Poster">Flash / Poster</option>
                        </select>
                      </div>
                    </div>

                    <AnimatePresence>
                      {formData.presentation_type !== 'None' && (
                        <motion.div initial={{ height:0, opacity:0 }} animate={{ height:'auto', opacity:1 }} exit={{ height:0, opacity:0 }} className="overflow-hidden">
                          <div className="pt-2 space-y-1.5">
                            <label className="text-xs font-semibold text-amber-500 uppercase tracking-wider">Upload Abstract (PDF)</label>
                            <label className="flex items-center gap-3 w-full bg-slate-900 border border-slate-700 border-dashed rounded-xl px-4 py-4 cursor-pointer hover:border-amber-500/50 hover:bg-slate-900/80 transition-all group">
                              <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-slate-900 transition-colors">
                                <Upload size={18} />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-white truncate">
                                  {file ? file.name : "Click to select a file..."}
                                </p>
                                <p className="text-xs text-slate-400 mt-0.5">Required for presentation tracking</p>
                              </div>
                              <input required type="file" accept=".pdf" className="hidden" onChange={handleFileChange} />
                            </label>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {error && (
                      <motion.div initial={{ opacity:0, y:-5 }} animate={{ opacity:1, y:0 }} className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                        {error}
                      </motion.div>
                    )}

                    <div className="pt-4">
                      <button 
                        type="submit" disabled={loading}
                        className="w-full flex items-center justify-center py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-900 font-black text-lg rounded-xl shadow-glow-amber transition-all hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-75 disabled:cursor-not-allowed"
                      >
                        {loading ? <><Loader2 size={20} className="animate-spin mr-2" /> Processing...</> : 'Complete Registration'}
                      </button>
                    </div>

                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
