import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import ThemeSwitcher from './ThemeSwitcher'
import AnimatedBackground from './AnimatedBackground'
import CursorEffect from './CursorEffect'
import FloatingParticles from './FloatingParticles'
import { personalInfo } from '../data/portfolioData'

const navItems = [
    { name: 'About', id: 'home', num: '01' },
    { name: 'Skills', id: 'skills', num: '02' },
    { name: 'Business Projects', id: 'projects', num: '03' },
    { name: 'Education', id: 'education', num: '04' },
    { name: 'Certificates', id: 'certificates', num: '05' },
    { name: 'Achievements', id: 'achievements', num: '06' },
    { name: 'Contact', id: 'contact', num: '07' },
]

const socialLinks = [
    { name: 'GitHub', Icon: FaGithub, url: personalInfo.social.github },
    { name: 'LinkedIn', Icon: FaLinkedin, url: personalInfo.social.linkedin },
    { name: 'Twitter', Icon: FaTwitter, url: personalInfo.social.twitter },
].filter((social) => social.url)

const Layout = ({ children }) => {
    const [scrolled, setScrolled] = useState(false)
    const [activeSection, setActiveSection] = useState('home')
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [showAmbientEffects, setShowAmbientEffects] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)

            // Track active section
            const sections = navItems.map(item => document.getElementById(item.id))
            const scrollPos = window.scrollY + 200

            sections.forEach((section, i) => {
                if (section) {
                    const top = section.offsetTop
                    const height = section.offsetHeight
                    if (scrollPos >= top && scrollPos < top + height) {
                        setActiveSection(navItems[i].id)
                    }
                }
            })
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        let idleId
        let timeoutId

        if ('requestIdleCallback' in window) {
            idleId = window.requestIdleCallback(() => setShowAmbientEffects(true), { timeout: 350 })
        } else {
            timeoutId = window.setTimeout(() => setShowAmbientEffects(true), 120)
        }

        return () => {
            if (idleId) window.cancelIdleCallback(idleId)
            if (timeoutId) window.clearTimeout(timeoutId)
        }
    }, [])

    const scrollToSection = (e, sectionId) => {
        e.preventDefault()
        setMobileMenuOpen(false)
        const element = document.getElementById(sectionId)
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
        }
    }

    return (
        <>
            {showAmbientEffects && <AnimatedBackground />}
            {showAmbientEffects && <CursorEffect />}
            {showAmbientEffects && <FloatingParticles />}

            {/* Premium Glass Navigation */}
            <motion.nav
                className={`navbar glass-nav ${scrolled ? 'scrolled' : ''}`}
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            >
                <div className="nav-inner">
                    {/* Logo */}
                    <motion.a
                        href="#home"
                        className="nav-logo"
                        onClick={(e) => scrollToSection(e, 'home')}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <span className="logo-bracket">{'<'}</span>
                        <span className="logo-name">{personalInfo.name}</span>
                        <span className="logo-bracket">{'/>'}</span>
                    </motion.a>

                    {/* Desktop Nav Links */}
                    <ul className="nav-links">
                        {navItems.map((item) => (
                            <li key={item.name}>
                                <a
                                    href={`#${item.id}`}
                                    className={activeSection === item.id ? 'active' : ''}
                                    onClick={(e) => scrollToSection(e, item.id)}
                                >
                                    <span className="nav-num">{item.num}.</span>
                                    <span className="nav-text">{item.name}</span>
                                    {activeSection === item.id && (
                                        <motion.div
                                            className="nav-indicator"
                                            layoutId="activeNav"
                                            transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                        />
                                    )}
                                </a>
                            </li>
                        ))}
                    </ul>

                    {/* Right side */}
                    <div className="nav-right">
                        <ThemeSwitcher />
                        <motion.button
                            className="mobile-menu-btn"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            whileTap={{ scale: 0.9 }}
                        >
                            {mobileMenuOpen ? <HiX size={24} /> : <HiMenuAlt3 size={24} />}
                        </motion.button>
                    </div>
                </div>

                {/* Scroll progress */}
                <motion.div className="scroll-progress" />
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        className="mobile-menu-overlay"
                        initial={{ opacity: 0, clipPath: "circle(0% at 95% 5%)" }}
                        animate={{ opacity: 1, clipPath: "circle(150% at 95% 5%)" }}
                        exit={{ opacity: 0, clipPath: "circle(0% at 95% 5%)" }}
                        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                    >
                        <div className="mobile-menu-content">
                            {navItems.map((item, index) => (
                                <motion.a
                                    key={item.name}
                                    href={`#${item.id}`}
                                    className={`mobile-menu-link ${activeSection === item.id ? 'active' : ''}`}
                                    onClick={(e) => scrollToSection(e, item.id)}
                                    initial={{ opacity: 0, x: 50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 + 0.2, duration: 0.4 }}
                                >
                                    <span className="mobile-num">{item.num}</span>
                                    <span className="mobile-text">{item.name}</span>
                                </motion.a>
                            ))}
                            {socialLinks.length > 0 && (
                                <motion.div
                                    className="mobile-socials"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.8 }}
                                >
                                    {socialLinks.map(({ name, Icon, url }) => (
                                        <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name}>
                                            <Icon />
                                        </a>
                                    ))}
                                </motion.div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Page Content */}
            <main>
                {children}
            </main>

            {/* Premium Footer */}
            <footer className="footer">
                <div className="footer-glow"></div>
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-top">
                            <div className="footer-brand">
                                <h2 className="footer-name">
                                    <span className="logo-bracket">{'<'}</span>
                                    {personalInfo.name}
                                    <span className="logo-bracket">{'/>'}</span>
                                </h2>
                                <p className="footer-tagline">Building a career in business management</p>
                            </div>
                            <div className="footer-nav">
                                <h4>Navigation</h4>
                                <div className="footer-links">
                                    {navItems.map(item => (
                                        <a key={item.name} href={`#${item.id}`} onClick={(e) => scrollToSection(e, item.id)}>
                                            {item.name}
                                        </a>
                                    ))}
                                </div>
                            </div>
                            {socialLinks.length > 0 && (
                                <div className="footer-social-section">
                                    <h4>Connect</h4>
                                    <div className="footer-socials">
                                        {socialLinks.map(({ name, Icon, url }) => (
                                            <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name}>
                                                <Icon />
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="footer-divider"></div>
                        <p className="copyright">
                            © 2026 <span style={{ color: 'var(--accent-color)' }}>{personalInfo.name}</span>. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Layout
