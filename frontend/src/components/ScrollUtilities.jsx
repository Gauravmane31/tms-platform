import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { ChevronUp } from 'lucide-react'

/* ─── Reading Progress Bar ─── */
function ProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 300, damping: 40, restDelta: 0.001 })

  return (
    <motion.div
      style={{ scaleX, transformOrigin: 'left' }}
      className="fixed top-0 left-0 right-0 h-[3px] z-[100] bg-gradient-to-r from-orange-400 via-orange-500 to-amber-400"
    />
  )
}

/* ─── Back to Top Button ─── */
function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const fn = () => setVisible(window.scrollY > 500)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const handleClick = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="back-to-top"
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0,  scale: 1   }}
          exit={  { opacity: 0, y: 16, scale: 0.9  }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          onClick={handleClick}
          className="fixed bottom-6 right-6 z-[90] w-11 h-11 rounded-2xl bg-blue-900 hover:bg-orange-500 text-white shadow-xl flex items-center justify-center transition-colors duration-200 group"
          aria-label="Back to top"
        >
          <ChevronUp size={20} className="group-hover:-translate-y-0.5 transition-transform duration-200" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

/* ─── Combined Export ─── */
export default function ScrollUtilities() {
  return (
    <>
      <ProgressBar />
      <BackToTop />
    </>
  )
}
