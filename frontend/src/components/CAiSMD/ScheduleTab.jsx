import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Clock, User } from 'lucide-react'
import api from '../../api/client'

const stagger = { hidden:{}, show:{ transition:{ staggerChildren: 0.1 } } }
const fadeUp  = { hidden:{ opacity:0, y:20 }, show:{ opacity:1, y:0 } }

const EVENT_COLORS = {
  'Keynote':     'border-amber-500 bg-amber-500/10 text-amber-500',
  'Hands-on':    'border-emerald-500 bg-emerald-500/10 text-emerald-400',
  'Oral':        'border-blue-500 bg-blue-500/10 text-blue-400',
  'Flash':       'border-fuchsia-500 bg-fuchsia-500/10 text-fuchsia-400',
  'Round Table': 'border-purple-500 bg-purple-500/10 text-purple-400',
}

export default function ScheduleTab() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  
  // To keep it simple, we extract unique dates to form the tabs natively
  const [activeDate, setActiveDate] = useState(null)
  const [uniqueDates, setUniqueDates] = useState([])

  useEffect(() => {
    async function fetchSchedule() {
      try {
        const { data } = await api.get('/caismd/schedule/')
        const results = data.results || data // handle pagination if any
        setEvents(results)
        
        // Extract unique days
        const dates = [...new Set(results.map(e => e.start_time.split('T')[0]))].sort()
        setUniqueDates(dates)
        if (dates.length > 0) setActiveDate(dates[0])
      } catch (err) {
        setError('Failed to load schedule.')
      } finally {
        setLoading(false)
      }
    }
    fetchSchedule()
  }, [])

  if (error) {
    return <div className="text-red-400 p-4 border border-red-500/20 rounded-xl bg-red-500/10 text-sm">{error}</div>
  }

  // Filter events by active tab
  const activeEvents = events.filter(e => e.start_time.startsWith(activeDate))

  return (
    <div className="w-full">
      {/* ── Tabs ── */}
      <div className="flex flex-wrap gap-2 mb-8">
        {loading ? (
          <div className="flex gap-2">
            <div className="w-[100px] h-[40px] rounded-xl bg-white/10 animate-pulse" />
            <div className="w-[100px] h-[40px] rounded-xl bg-white/10 animate-pulse" />
          </div>
        ) : uniqueDates.map((date, idx) => (
          <button 
            key={date}
            onClick={() => setActiveDate(date)}
            className={`px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
              activeDate === date 
              ? 'bg-amber-500 text-slate-900 shadow-[0_0_20px_rgba(245,158,11,0.3)]' 
              : 'bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10'
            }`}
          >
            Day {idx + 1}
          </button>
        ))}
      </div>

      {/* ── Timeline ── */}
      {loading ? (
        <div className="space-y-4">
          <div className="h-[120px] rounded-2xl bg-white/5 border border-white/10 animate-pulse" />
          <div className="h-[120px] rounded-2xl bg-white/5 border border-white/10 animate-pulse" />
          <div className="h-[120px] rounded-2xl bg-white/5 border border-white/10 animate-pulse" />
        </div>
      ) : (
        <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-4">
          {activeEvents.map((ev) => {
            const dateObjStart = new Date(ev.start_time)
            const dateObjEnd   = new Date(ev.end_time)
            const timeStr = `${dateObjStart.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})} - ${dateObjEnd.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}`
            const colorClass = EVENT_COLORS[ev.event_type] || 'border-slate-500 bg-slate-500/10 text-slate-400'

            return (
              <motion.div 
                key={ev.id} variants={fadeUp} 
                className={`relative overflow-hidden p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-colors`}
              >
                {/* Event Type Tab */}
                <div className="absolute top-0 right-0">
                  <div className={`text-[10px] font-bold px-3 py-1.5 rounded-bl-lg border-l border-b uppercase tracking-widest ${colorClass}`}>
                    {ev.event_type_display}
                  </div>
                </div>

                <h3 className="font-display font-bold text-lg text-white mb-2 pr-24">{ev.title}</h3>
                
                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400 mb-3">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <Clock size={14} className="text-amber-500/70" />
                    <span className="truncate">{timeStr}</span>
                  </div>
                  {ev.speaker && (
                    <div className="flex items-center gap-1.5 min-w-0">
                      <User size={14} className="text-amber-500/70" />
                      <span className="truncate">{ev.speaker}</span>
                    </div>
                  )}
                </div>

                {ev.description && (
                  <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
                    {ev.description}
                  </p>
                )}
              </motion.div>
            )
          })}
          
          {activeEvents.length === 0 && (
            <div className="text-center py-12 text-slate-500 border border-white/10 rounded-2xl border-dashed">
              No events scheduled for this day yet.
            </div>
          )}
        </motion.div>
      )}
    </div>
  )
}
