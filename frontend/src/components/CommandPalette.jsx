import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X, Dna, FlaskConical, Briefcase, Scale, BarChart3, Users, BookOpen, Target, ExternalLink, ArrowRight, Code2, Command } from 'lucide-react'

/* ─── Search index ─── */
const SEARCH_DATA = [
  {
    category: 'Workshops',
    items: [
      { id:'caismd',    label:'CAiSMD Workshop',                 desc:'Computational Applications in Secondary Metabolite Discovery',   icon:<FlaskConical size={16}/>, to:'/initiatives' },
      { id:'lifesci',   label:'Life Sciences Wing',              desc:'Genomics, Drug Discovery & Computational Biology research',       icon:<Dna size={16}/>,           to:'/initiatives' },
    ],
  },
  {
    category: 'Opportunities',
    items: [
      { id:'aicte',     label:'AICTE Internship Portal',         desc:'Official 6-month virtual internship listings',                  icon:<Briefcase size={16}/>,     href:'https://internship.aicte-india.org' },
      { id:'interns',   label:'Internshala Applications',        desc:'Apply to open roles on Internshala',                            icon:<ExternalLink size={16}/>,  href:'https://internshala.com' },
      { id:'webdev',    label:'Web Development Track',           desc:'React.js & Django · 6-month remote internship',                 icon:<Code2 size={16}/>,         to:'/internships' },
      { id:'legal',     label:'Legal Research Track',            desc:'NGO Laws, 80G/12A Compliance · 6-month remote',                 icon:<Scale size={16}/>,         to:'/internships' },
      { id:'biz',       label:'Business Research Track',         desc:'Data Analysis & BI · 6-month remote internship',                icon:<BarChart3 size={16}/>,     to:'/internships' },
      { id:'hr',        label:'Human Resources Track',           desc:'HR Process Automation · 6-month remote internship',             icon:<Users size={16}/>,         to:'/internships' },
    ],
  },
  {
    category: 'Research',
    items: [
      { id:'mission',   label:'Our Mission & Philosophy',        desc:'Open Bharat development and the Kalam vision',                  icon:<Target size={16}/>,        to:'/mission' },
      { id:'opencollab',label:'Open Collaboration Model',        desc:'How TMS Foundation runs goal-oriented open tasks for Bharat',   icon:<BookOpen size={16}/>,      to:'/mission' },
    ],
  },
]

/* ─── Variants ─── */
const backdropVariants = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { duration: 0.18 } },
  exit:   { opacity: 0, transition: { duration: 0.15 } },
}
const panelVariants = {
  hidden: { opacity: 0, scale: 0.95, y: -16 },
  show:   { opacity: 1, scale: 1,    y: 0,   transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] } },
  exit:   { opacity: 0, scale: 0.96, y: -8,  transition: { duration: 0.15 } },
}

export default function CommandPalette({ open, onClose }) {
  const [query,   setQuery]   = useState('')
  const [focused, setFocused] = useState(null)
  const inputRef  = useRef(null)
  const navigate  = useNavigate()

  /* focus input when opened */
  useEffect(() => {
    if (open) { setTimeout(() => inputRef.current?.focus(), 60); setQuery(''); setFocused(null) }
  }, [open])

  /* close on Escape */
  useEffect(() => {
    const fn = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', fn)
    return () => document.removeEventListener('keydown', fn)
  }, [onClose])

  /* filter results */
  const q = query.toLowerCase()
  const filtered = SEARCH_DATA.map(section => ({
    ...section,
    items: q ? section.items.filter(i => i.label.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q)) : section.items,
  })).filter(s => s.items.length > 0)

  const handleSelect = (item) => {
    onClose()
    if (item.to)   navigate(item.to)
    if (item.href) window.open(item.href, '_blank', 'noopener')
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="cp-backdrop"
            variants={backdropVariants} initial="hidden" animate="show" exit="exit"
            onClick={onClose}
            className="fixed inset-0 z-[90] bg-slate-900/60 backdrop-blur-sm"
          />

          {/* Panel */}
          <div className="fixed inset-0 z-[91] flex items-start justify-center pt-[12vh] px-4 pointer-events-none">
            <motion.div
              key="cp-panel"
              variants={panelVariants} initial="hidden" animate="show" exit="exit"
              className="pointer-events-auto w-full max-w-xl rounded-2xl overflow-hidden bg-white border border-gray-200 shadow-2xl"
            >
              {/* Search input row */}
              <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100">
                <Search size={18} className="text-gray-400 flex-shrink-0" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Search workshops, internships, research…"
                  className="flex-grow text-sm text-gray-900 placeholder-gray-400 focus:outline-none bg-transparent"
                />
                {query && (
                  <button onClick={() => setQuery('')} className="text-gray-400 hover:text-gray-600 flex-shrink-0">
                    <X size={16} />
                  </button>
                )}
                <kbd className="hidden sm:flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-semibold text-gray-400 bg-gray-100 border border-gray-200 rounded">
                  ESC
                </kbd>
              </div>

              {/* Results */}
              <div className="max-h-[420px] overflow-y-auto py-2">
                {filtered.length === 0 ? (
                  <div className="py-12 text-center text-sm text-gray-400">
                    No results for <span className="font-semibold text-gray-600">"{query}"</span>
                  </div>
                ) : (
                  filtered.map(section => (
                    <div key={section.category} className="mb-1">
                      <p className="px-5 py-2 text-[10px] font-black text-gray-400 tracking-widest uppercase">{section.category}</p>
                      {section.items.map(item => (
                        <button
                          key={item.id}
                          onClick={() => handleSelect(item)}
                          onMouseEnter={() => setFocused(item.id)}
                          onMouseLeave={() => setFocused(null)}
                          className={`w-full flex items-center gap-3.5 px-5 py-3 text-left transition-colors duration-100 group ${
                            focused === item.id ? 'bg-orange-50' : 'hover:bg-gray-50'
                          }`}
                        >
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 border transition-colors ${
                            focused === item.id ? 'bg-orange-100 border-orange-200 text-orange-600' : 'bg-gray-100 border-gray-200 text-gray-500'
                          }`}>
                            {item.icon}
                          </div>
                          <div className="flex-grow min-w-0">
                            <p className={`text-sm font-semibold truncate ${focused === item.id ? 'text-orange-600' : 'text-gray-900'}`}>{item.label}</p>
                            <p className="text-xs text-gray-400 truncate">{item.desc}</p>
                          </div>
                          <ArrowRight size={14} className={`flex-shrink-0 transition-all duration-150 ${focused === item.id ? 'text-orange-400 translate-x-0.5' : 'text-gray-300'}`} />
                        </button>
                      ))}
                    </div>
                  ))
                )}
              </div>

              {/* Footer hint */}
              <div className="px-5 py-3 border-t border-gray-100 flex items-center gap-4 text-[10px] text-gray-400">
                <span className="flex items-center gap-1.5"><Command size={11} /> K &nbsp;or&nbsp; Ctrl + K to toggle</span>
                <span className="flex items-center gap-1.5">↑↓ to navigate</span>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
