import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { FaGithub, FaLinkedin, FaTwitter, FaDownload } from 'react-icons/fa'
import { useState, useEffect, useRef } from 'react'
import profileImg from '../newprofilepic.jpeg'
import { personalInfo } from '../data/portfolioData'

const socialLinks = [
    { Icon: FaGithub, url: personalInfo.social.github, label: 'GitHub' },
    { Icon: FaLinkedin, url: personalInfo.social.linkedin, label: 'LinkedIn' },
    { Icon: FaTwitter, url: personalInfo.social.twitter, label: 'Twitter' },
].filter((social) => social.url)

const TypedText = () => {
    const words = personalInfo.titles;
    const [currentWord, setCurrentWord] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const [loopNum, setLoopNum] = useState(0);
    const [typingSpeed, setTypingSpeed] = useState(150);

    useEffect(() => {
        const handleTyping = () => {
            const i = loopNum % words.length;
            const fullText = words[i];

            setCurrentWord(isDeleting
                ? fullText.substring(0, currentWord.length - 1)
                : fullText.substring(0, currentWord.length + 1)
            );

            setTypingSpeed(isDeleting ? 30 : 150);

            if (!isDeleting && currentWord === fullText) {
                setTimeout(() => setIsDeleting(true), 1500);
            } else if (isDeleting && currentWord === "") {
                setIsDeleting(false);
                setLoopNum(loopNum + 1);
            }
        };

        const timer = setTimeout(handleTyping, typingSpeed);
        return () => clearTimeout(timer);
    }, [currentWord, isDeleting, loopNum, typingSpeed, words]);

    return (
        <span style={{ display: "inline-block", minHeight: "1.2em" }}>
            {currentWord}
            <span className="typing-cursor">&nbsp;</span>
        </span>
    );
};

// Magnetic hover for social icons
const MagneticIcon = ({ children, className }) => {
    const ref = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const springConfig = { damping: 15, stiffness: 150 };
    const springX = useSpring(x, springConfig);
    const springY = useSpring(y, springConfig);

    const handleMouseMove = (e) => {
        const rect = ref.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        x.set((e.clientX - centerX) * 0.3);
        y.set((e.clientY - centerY) * 0.3);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            className={className}
            style={{ x: springX, y: springY }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            whileHover={{ scale: 1.15, backgroundColor: 'var(--accent-color)', color: '#fff' }}
            whileTap={{ scale: 0.9 }}
        >
            {children}
        </motion.div>
    );
};

// 3D Tilt component for profile image
const TiltImage = ({ children }) => {
    const ref = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const springConfig = { damping: 20, stiffness: 100 };
    const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [15, -15]), springConfig);
    const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-15, 15]), springConfig);

    const handleMouseMove = (e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const xPos = (e.clientX - rect.left) / rect.width - 0.5;
        const yPos = (e.clientY - rect.top) / rect.height - 0.5;
        x.set(xPos);
        y.set(yPos);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
                perspective: 1000,
            }}
        >
            {children}
        </motion.div>
    );
};

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.2,
        }
    }
}

const itemVariants = {
    hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
    visible: {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: {
            duration: 0.7,
            ease: [0.4, 0, 0.2, 1]
        }
    }
}

const floatVariants = {
    initial: { y: 0 },
    animate: {
        y: [-10, 10, -10],
        transition: {
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
        }
    }
}

const Home = () => {
    // High-performance mouse tracking using framer-motion values (bypasses React renders)
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 25, stiffness: 150, mass: 0.5 };
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    // Parallax layers
    const textX = useTransform(springX, [-1, 1], [12, -12]);
    const textY = useTransform(springY, [-1, 1], [12, -12]);

    const imgX = useTransform(springX, [-1, 1], [-15, 15]);
    const imgY = useTransform(springY, [-1, 1], [-15, 15]);

    useEffect(() => {
        let isTicking = false;
        const handleMouseMove = (e) => {
            if (!isTicking) {
                window.requestAnimationFrame(() => {
                    mouseX.set((e.clientX / window.innerWidth - 0.5) * 2);
                    mouseY.set((e.clientY / window.innerHeight - 0.5) * 2);
                    isTicking = false;
                });
                isTicking = true;
            }
        };
        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [mouseX, mouseY]);

    return (
        <section className="hero" id="hero-section">
            <div className="container">
                <div className="hero-layout">
                    {/* Left vertical accent bar */}
                    <motion.div
                        className="hero-accent-bar"
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ duration: 1, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
                    >
                        <div className="accent-line"></div>
                        {socialLinks.length > 0 && (
                            <div className="accent-socials">
                            {socialLinks.map((social, idx) => (
                                <motion.a
                                    key={social.label}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 1 + idx * 0.15 }}
                                    whileHover={{ color: 'var(--accent-color)', scale: 1.2 }}
                                >
                                    <social.Icon size={24} />
                                </motion.a>
                            ))}
                            </div>
                        )}
                        <div className="accent-line"></div>
                    </motion.div>

                    {/* Main hero content */}
                    <div className="hero-main">
                        {/* Text Section */}
                        <motion.div
                            className="hero-text"
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                            style={{
                                x: textX,
                                y: textY
                            }}
                        >
                            <motion.div className="hero-label" variants={itemVariants}>
                                <span className="label-line"></span>
                                <span className="label-text">WELCOME TO MY PORTFOLIO</span>
                            </motion.div>

                            <motion.h1 variants={itemVariants} className="hero-title">
                                Hello, I'm<br />
                                <motion.span
                                    className="name gradient-text animated-gradient"
                                    animate={{
                                        backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                                    }}
                                    transition={{
                                        duration: 5,
                                        repeat: Infinity,
                                        ease: "linear"
                                    }}
                                >
                                    {personalInfo.name}
                                </motion.span>
                            </motion.h1>

                            <motion.h3
                                variants={itemVariants}
                                className="hero-role"
                            >
                                <span className="role-bracket">{'{ '}</span>
                                <TypedText />
                                <span className="role-bracket">{' }'}</span>
                            </motion.h3>

                            <motion.p variants={itemVariants} className="hero-bio">
                                {personalInfo.bio}
                            </motion.p>

                            <motion.div className="hero-cta" variants={itemVariants}>
                                {personalInfo.resumeLink && (
                                    <motion.a
                                        href={personalInfo.resumeLink}
                                        download="Harshit_Tiwari_Resume.pdf"
                                        className="btn-primary glow-btn"
                                        whileHover={{
                                            scale: 1.05,
                                            boxShadow: "0 0 40px rgba(var(--accent-rgb), 0.4)",
                                        }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <span>Download Resume</span>
                                        <FaDownload />
                                    </motion.a>
                                )}
                                <motion.a
                                    href="#contact"
                                    className="btn-outline"
                                    whileHover={{
                                        scale: 1.05,
                                        borderColor: 'var(--accent-color)',
                                    }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                                    }}
                                >
                                    <span>Let's Talk</span>
                                </motion.a>
                            </motion.div>


                        </motion.div>

                        {/* Image Section */}
                        <motion.div
                            className="hero-image"
                            initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            transition={{
                                delay: 0.4,
                                duration: 1,
                                type: "spring",
                                stiffness: 80
                            }}
                            style={{
                                x: imgX,
                                y: imgY
                            }}
                        >
                            {/* Hexagonal frame */}
                            <div className="hero-image-frame">
                                {/* Animated orbit rings */}
                                <motion.div
                                    className="orbit-ring orbit-1"
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                >
                                    <div className="orbit-dot"></div>
                                </motion.div>
                                <motion.div
                                    className="orbit-ring orbit-2"
                                    animate={{ rotate: -360 }}
                                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                                >
                                    <div className="orbit-dot"></div>
                                </motion.div>
                                <motion.div
                                    className="orbit-ring orbit-3"
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                                >
                                    <div className="orbit-dot"></div>
                                </motion.div>

                                {/* Profile image */}
                                <TiltImage>
                                    <motion.div
                                        className="profile-img-wrapper"
                                        variants={floatVariants}
                                        initial="initial"
                                        animate="animate"
                                    >
                                        <img
                                            src={profileImg}
                                            alt={personalInfo.name}
                                            className="profile-img"
                                        />
                                        <div className="profile-glow"></div>
                                    </motion.div>
                                </TiltImage>

                                {/* Floating badge */}
                                <motion.div
                                    className="status-badge"
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 1.5, type: "spring" }}
                                >
                                    <span className="status-dot"></span>
                                    <span>Open to MBA internships</span>
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>


                </div>
            </div>
        </section>
    )
}

export default Home
