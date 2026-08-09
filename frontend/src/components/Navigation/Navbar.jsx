import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Search, ChevronDown, ChevronRight, Command } from 'lucide-react'
import logoImg from '../../assets/fevicon.png'

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Our Programs', to: '/our-programs', dropdown: [
      { label: 'Life Sciences Wing', to: '/our-programs/life-sciences-wing' },
      { label: 'EViNetCo-wing', to: '/our-programs/evinetco-wing' },
      { label: 'Agri Wing', to: '/our-programs/agri-wing' },
    ]
  },
  { label: 'About', to: '/about', dropdown: [
      { label: 'About Us', to: '/about' },
      { label: 'FAQs', to: '/about/faqs' },
    ]
  },
  { label: 'CAiSMD', to: '/caismd', dropdown: [
      { label: 'Flyer', to: '/caismd/flyer' },
      { label: 'Workshop', to: '/caismd/workshop' },
      { label: 'Speakers', to: '/caismd/speakers2024' },
      { label: 'Registration Form-2024', to: '/caismd/registration-form-2024' },
      { label: 'Schedule', to: '/caismd/schedule' },
      { label: 'Downloads', to: '/caismd/downloads' },
      { label: 'Contact Organizers', to: '/caismd/contact' },
      { label: 'Organizers', to: '/caismd/organizers' },
      { label: 'CAiSMD 2022', to: '/caismd/caismd2022', subDropdown: [
          { label: 'Overview', to: '/caismd/caismd2022' },
          { label: 'Downloads', to: '/caismd/caismd2022/downloads' }
      ] },
      { label: 'CAiS (2021)', to: '/caismd/caismd2021', subDropdown: [
          { label: 'Overview', to: '/caismd/caismd2021' },
          { label: 'Downloads', to: '/caismd/caismd2021/downloads' }
      ] },
    ]
  }
];

const menuVariants = {
  hidden: { opacity: 0, y: 12, scale: 0.95 },
  show:   { opacity: 1, y: 0,  scale: 1,    transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] } },
  exit:   { opacity: 0, y: 8,  scale: 0.95, transition: { duration: 0.14 } },
}

export default function Navbar({ onOpenPalette, onOpenDrawer }) {
  const [mobileOpen, setMobileOpen]   = useState(false)
  const [activeMenu, setActiveMenu]   = useState(null)
  const [activeSubMenu, setActiveSubMenu] = useState(null)
  const [scrolled,   setScrolled]     = useState(false)
  const menuTimeout                   = useRef(null)
  const subMenuTimeout                = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => { setMobileOpen(false); setActiveMenu(null); setActiveSubMenu(null) }, [pathname])

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const openMenu  = (key) => { clearTimeout(menuTimeout.current); setActiveMenu(key) }
  const closeMenu = ()    => { menuTimeout.current = setTimeout(() => setActiveMenu(null), 120) }
  
  const openSubMenu = (key) => { clearTimeout(subMenuTimeout.current); setActiveSubMenu(key) }
  const closeSubMenu = () => { subMenuTimeout.current = setTimeout(() => setActiveSubMenu(null), 120) }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0,   opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? 'bg-white/96 backdrop-blur-md shadow-lg shadow-blue-900/8' : 'bg-white/90 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* ── Logo ── */}
          <Link to="/" className="flex items-center gap-3 group flex-shrink-0">
            <motion.img 
              src={logoImg} 
              alt="TMS Foundation Logo" 
              whileHover={{ rotate: 8, scale: 1.1 }} 
              transition={{ type: 'spring', stiffness: 300 }} 
              className="w-12 h-12 object-contain"
            />
            <div>
              <p className="font-display font-bold text-blue-900 text-[17px] leading-none group-hover:text-orange-500 transition-colors">TMS Foundation</p>
            </div>
          </Link>

          {/* ── Desktop Nav ── */}
          <nav className="hidden lg:flex items-center gap-4" onMouseLeave={closeMenu}>
            {NAV_ITEMS.map((item, idx) => (
              item.dropdown ? (
                <div 
                  key={item.label}
                  className="relative h-full flex items-center"
                  onMouseEnter={() => openMenu(item.label)}
                  onMouseLeave={closeMenu}
                >
                  <Link
                    to={item.to}
                    className={`flex items-center gap-1.5 px-4 py-2 text-[15px] font-medium transition-all duration-150 ${
                      activeMenu === item.label ? 'text-blue-900 bg-gray-50 rounded-md' : 'text-gray-600 hover:text-blue-900'
                    }`}
                  >
                    {item.label}
                    <motion.span animate={{ rotate: activeMenu === item.label ? 180 : 0 }} transition={{ duration: 0.2 }}>
                      <ChevronDown size={14} className={activeMenu === item.label ? 'text-blue-900' : 'text-gray-400'} />
                    </motion.span>
                  </Link>

                  <AnimatePresence>
                    {activeMenu === item.label && (
                      <motion.div
                        variants={menuVariants} initial="hidden" animate="show" exit="exit"
                        onMouseEnter={() => openMenu(item.label)}
                        className="absolute top-[calc(100%+0px)] left-0 min-w-[240px] rounded-sm bg-white/95 backdrop-blur-md border border-gray-100 shadow-xl z-50 py-2"
                      >
                        {item.dropdown.map((subItem) => (
                          <div 
                            key={subItem.label}
                            className="relative"
                            onMouseEnter={() => subItem.subDropdown ? openSubMenu(subItem.label) : setActiveSubMenu(null)}
                            onMouseLeave={() => subItem.subDropdown ? closeSubMenu() : null}
                          >
                            <Link 
                              to={subItem.to}
                              className="flex items-center justify-between px-6 py-3 text-[14px] text-gray-600 hover:bg-gray-50 hover:text-blue-900 transition-colors group"
                            >
                              <span>{subItem.label}</span>
                              {subItem.subDropdown && <ChevronRight size={14} className="text-gray-400 group-hover:text-blue-900" />}
                            </Link>

                            {/* Sub-dropdown */}
                            {subItem.subDropdown && activeSubMenu === subItem.label && (
                                <motion.div
                                  initial={{ opacity: 0, x: 5 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  className="absolute top-0 left-full min-w-[200px] rounded-sm bg-white/95 backdrop-blur-md border border-gray-100 shadow-xl py-2 z-50"
                                >
                                  {subItem.subDropdown.map(nested => (
                                    <Link key={nested.label} to={nested.to} className="block px-6 py-3 text-[14px] text-gray-600 hover:bg-gray-50 hover:text-blue-900">
                                      {nested.label}
                                    </Link>
                                  ))}
                                </motion.div>
                            )}
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <NavLink key={item.to} to={item.to} end={item.to === '/'}
                  className={({ isActive }) =>
                    `relative px-4 py-2 text-[15px] font-medium transition-all duration-150 ${
                      isActive ? 'text-blue-900 font-semibold bg-gray-50 rounded-md' : 'text-gray-600 hover:text-blue-900'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )
            ))}

            {/* We preserve the search shortcut icon since it was in the corner previously and allows them to search */}
            <div className="pl-6 ml-2 border-l border-gray-200">
              <button
                onClick={onOpenPalette}
                className="flex items-center gap-2 text-gray-600 hover:text-blue-900 transition-colors"
                aria-label="Search"
              >
                <Search size={22} />
              </button>
            </div>
            
            {/* Keeping the drawer toggle menu (hamburger) for consistency with their image which showed it on the far right */}
            <button
               onClick={onOpenDrawer}
               className="ml-4 text-gray-600 hover:text-blue-900 transition-colors"
            >
              <Menu size={26} strokeWidth={1.5} />
            </button>
          </nav>

          {/* ── Mobile row ── */}
          <div className="lg:hidden flex items-center gap-4">
            <button onClick={onOpenPalette} className="text-gray-600 hover:text-blue-900 transition-colors">
              <Search size={22} />
            </button>
            <button onClick={() => setMobileOpen(v => !v)} className="text-gray-600 hover:text-blue-900 transition-colors" aria-label="Toggle menu">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={mobileOpen ? 'x' : 'menu'}
                  initial={{ rotate:-90, opacity:0 }} animate={{ rotate:0, opacity:1 }} exit={{ rotate:90, opacity:0 }}
                  transition={{ duration:0.15 }}
                >
                  {mobileOpen ? <X size={26} strokeWidth={1.5} /> : <Menu size={26} strokeWidth={1.5} />}
                </motion.div>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile Drawer Nav ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity:0, height:0 }} animate={{ opacity:1, height:'auto' }} exit={{ opacity:0, height:0 }}
            transition={{ duration:0.25, ease:'easeInOut' }}
            className="overflow-hidden lg:hidden border-t border-gray-100 bg-white shadow-xl"
          >
            <div className="px-6 py-4 space-y-4 max-h-[85vh] overflow-y-auto">
              {NAV_ITEMS.map((item, i) => (
                <div key={item.label}>
                   {item.dropdown ? (
                       <div className="mb-2">
                           <div className="text-sm font-bold text-gray-800 mb-2">{item.label}</div>
                           <div className="pl-4 border-l-2 border-gray-100 space-y-1">
                               {item.dropdown.map(subItem => (
                                   <NavLink key={subItem.label} to={subItem.to}
                                     onClick={() => setMobileOpen(false)}
                                     className={({ isActive }) => `block py-2 text-[15px] ${isActive ? 'text-blue-900 font-bold' : 'text-gray-600 hover:text-blue-900'}`}
                                   >
                                       {subItem.label}
                                   </NavLink>
                               ))}
                           </div>
                       </div>
                   ) : (
                       <NavLink to={item.to} end={item.to === '/'}
                         onClick={() => setMobileOpen(false)}
                         className={({ isActive }) => `block py-2 text-[16px] font-bold ${isActive ? 'text-blue-900' : 'text-gray-800'}`}
                       >
                         {item.label}
                       </NavLink>
                   )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
