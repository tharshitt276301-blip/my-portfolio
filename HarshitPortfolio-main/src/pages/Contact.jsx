import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin, FaPaperPlane } from 'react-icons/fa'
import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { contactInfo, personalInfo } from '../data/portfolioData'

const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

// 3D Tilt Card Component
const TiltCard = ({ children, className }) => {
    const ref = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const springConfig = { damping: 20, stiffness: 150 };
    const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), springConfig);
    const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), springConfig);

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
            className={className}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
            }}
        >
            {children}
        </motion.div>
    );
};

// Magnetic Icon Component
const MagneticIcon = ({ children, className }) => {
    const ref = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const springConfig = { damping: 20, stiffness: 200 };
    const springX = useSpring(x, springConfig);
    const springY = useSpring(y, springConfig);

    const handleMouseMove = (e) => {
        const rect = ref.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        x.set((e.clientX - centerX) * 0.2);
        y.set((e.clientY - centerY) * 0.2);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            className={className}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ x: springX, y: springY }}
        >
            {children}
        </motion.div>
    );
};

// Animated Input Component
const AnimatedInput = ({ type = "text", placeholder, required, rows, name }) => {
    const [isFocused, setIsFocused] = useState(false);
    const [hasValue, setHasValue] = useState(false);

    const InputComponent = rows ? 'textarea' : 'input';

    return (
        <motion.div
            className={`animated-input-wrapper ${isFocused ? 'focused' : ''} ${hasValue ? 'has-value' : ''}`}
            animate={{
                scale: isFocused ? 1.02 : 1,
            }}
            transition={{ duration: 0.2 }}
        >
            <InputComponent
                type={type}
                name={name}
                placeholder={placeholder}
                required={required}
                rows={rows}
                onFocus={() => setIsFocused(true)}
                onBlur={(e) => {
                    setIsFocused(false);
                    setHasValue(e.target.value.length > 0);
                }}
                onChange={(e) => setHasValue(e.target.value.length > 0)}
            />
            <motion.div
                className="input-glow"
                animate={{
                    opacity: isFocused ? 1 : 0,
                    scale: isFocused ? 1 : 0.95,
                }}
                transition={{ duration: 0.3 }}
            />
            <motion.div
                className="input-border-animation"
                animate={{
                    scaleX: isFocused ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
            />
        </motion.div>
    );
};

// Staggered animation variants
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.2,
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            type: "spring",
            stiffness: 100,
            damping: 15
        }
    }
};

const titleVariants = {
    hidden: { opacity: 0, y: -30, filter: 'blur(10px)' },
    visible: {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] }
    }
};

// Contact items data - using imported contactInfo
const contactItems = [
    {
        icon: FaEnvelope,
        title: 'Email',
        value: contactInfo.email,
        link: `mailto:${contactInfo.email}`,
        delay: 0,
        color: '#667eea'
    },
    {
        icon: FaPhone,
        title: 'Phone',
        value: contactInfo.phone,
        link: `tel:${contactInfo.phone}`,
        delay: 0.05,
        color: '#38ef7d'
    },
    {
        icon: FaGithub,
        title: 'GitHub',
        value: 'Github Profile',
        link: personalInfo.social.github,
        delay: 0.1,
        color: '#ffffff'
    },
    {
        icon: FaLinkedin,
        title: 'LinkedIn',
        value: 'LinkedIn Profile',
        link: personalInfo.social.linkedin,
        delay: 0.15,
        color: '#0077b5'
    }
].filter((item) => item.value && item.link);

const Contact = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [submitError, setSubmitError] = useState('');
    const [submitNotice, setSubmitNotice] = useState('');
    const formRef = useRef(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        const form = formRef.current;

        if (!form) {
            setSubmitError('The contact form is unavailable. Please refresh the page and try again.');
            return;
        }

        setSubmitError('');
        setSubmitNotice('');

        if (EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY) {
            setIsSubmitting(true);
            emailjs
                .sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form, { publicKey: EMAILJS_PUBLIC_KEY })
                .then(() => {
                    setIsSubmitting(false);
                    setIsSubmitted(true);
                    form.reset();
                    setTimeout(() => setIsSubmitted(false), 4000);
                })
                .catch(() => {
                    setIsSubmitting(false);
                    setSubmitError('Failed to send. Please try again or email Harshit directly.');
                });
            return;
        }

        const formData = new FormData(form);
        const recipient = contactInfo.email.trim();
        if (!recipient) {
            setSubmitError('Harshit’s contact email has not been configured.');
            return;
        }

        const senderName = String(formData.get('from_name') || '');
        const senderEmail = String(formData.get('from_email') || '');
        const subject = String(formData.get('subject') || 'Portfolio enquiry');
        const message = String(formData.get('message') || '');
        const body = `Name: ${senderName}\nEmail: ${senderEmail}\n\n${message}`;
        window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setSubmitNotice('Your email app should open with the message ready. Review it and press Send there.');
        form.reset();
    };

    return (
        <section className="contact contact-section">
            <div className="container">
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={containerVariants}
                >
                    {/* Animated Title */}
                    <motion.h2
                        className="section-title contact-title"
                        variants={titleVariants}
                    >
                        Get in Touch
                    </motion.h2>

                    <div className="contact-content">
                        {/* Contact Info Section */}
                        <motion.div
                            className="contact-info"
                            variants={itemVariants}
                        >
                            <motion.h3
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.15 }}
                            >
                                Let's connect
                            </motion.h3>
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.2 }}
                            >
                                {contactInfo.contactMessage}
                            </motion.p>

                            {/* Animated Contact Items */}
                            <div className="contact-details">
                                {contactItems.length > 0 ? contactItems.map((item, index) => (
                                    <motion.div
                                        key={item.title}
                                        className="contact-item"
                                        initial={{ opacity: 0, x: -30 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{
                                            delay: 0.25 + index * 0.08,
                                            type: "spring",
                                            stiffness: 120
                                        }}
                                        whileHover={{ x: 10 }}
                                    >
                                        <MagneticIcon className="icon-box-wrapper">
                                            <motion.div
                                                className="icon-box"
                                                style={{ '--icon-color': item.color }}
                                                animate={{
                                                    y: [0, -5, 0],
                                                }}
                                                transition={{
                                                    duration: 2,
                                                    repeat: Infinity,
                                                    delay: item.delay,
                                                    ease: "easeInOut"
                                                }}
                                                whileHover={{
                                                    scale: 1.1,
                                                    rotate: [0, -10, 10, 0],
                                                    boxShadow: `0 0 25px ${item.color}60`
                                                }}
                                            >
                                                <item.icon />
                                            </motion.div>
                                        </MagneticIcon>
                                        <div className="contact-item-text">
                                            <h4>{item.title}</h4>
                                            <a 
                                                href={item.link} 
                                                target="_blank" 
                                                rel="noopener noreferrer"
                                                className="contact-link"
                                                style={{ color: 'var(--text-secondary)', textDecoration: 'none', transition: 'color 0.3s' }}
                                                onMouseEnter={(e) => e.target.style.color = 'var(--accent-color)'}
                                                onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
                                            >
                                                {item.value}
                                            </a>
                                        </div>
                                    </motion.div>
                                )) : (
                                    <p className="contact-pending-note">
                                        Public contact details and professional links will be added when provided.
                                    </p>
                                )}
                            </div>
                        </motion.div>

                        {contactInfo.contactFormEnabled ? (
                        /* 3D Tilt Contact Form */
                        <TiltCard className="form-tilt-wrapper">
                            <motion.form
                                ref={formRef}
                                className="contact-form glass-card"
                                onSubmit={handleSubmit}
                                variants={itemVariants}
                            >
                                <input type="hidden" name="to_name" value={personalInfo.name} />

                                {/* Gradient Border */}
                                <div className="gradient-border-animated" />

                                <motion.div
                                    className="form-header"
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                >
                                    <h3>Send a Message</h3>
                                </motion.div>

                                <motion.div
                                    className="input-group"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.36 }}
                                >
                                    <AnimatedInput
                                        type="text"
                                        name="from_name"
                                        placeholder="Your Name"
                                        required
                                    />
                                </motion.div>

                                <motion.div
                                    className="input-group"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.42 }}
                                >
                                    <AnimatedInput
                                        type="email"
                                        name="from_email"
                                        placeholder="Email Address"
                                        required
                                    />
                                </motion.div>

                                <motion.div
                                    className="input-group"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.48 }}
                                >
                                    <AnimatedInput
                                        name="subject"
                                        placeholder="Subject"
                                        required
                                    />
                                </motion.div>

                                <motion.div
                                    className="input-group"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.54 }}
                                >
                                    <AnimatedInput
                                        name="message"
                                        placeholder="Type your message here..."
                                        required
                                        rows={5}
                                    />
                                </motion.div>

                                {/* Animated Submit Button */}
                                <p className="contact-form-note">
                                    {EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY
                                        ? 'Your message will be sent using the configured contact service.'
                                        : 'Submitting opens your email app so you can review and send the message.'}
                                </p>
                                <motion.button
                                    type="submit"
                                    className={`submit-btn ${isSubmitting ? 'submitting' : ''} ${isSubmitted ? 'submitted' : ''}`}
                                    whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(var(--accent-rgb), 0.5)' }}
                                    whileTap={{ scale: 0.98 }}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.6 }}
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? (
                                        <motion.div
                                            className="spinner"
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                        />
                                    ) : isSubmitted ? (
                                        <motion.span
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ type: "spring" }}
                                        >
                                            ✓ Message Sent!
                                        </motion.span>
                                    ) : (
                                        <>
                                            Send Message
                                            <FaPaperPlane className="btn-icon" />
                                        </>
                                    )}

                                    {/* Button glow effect */}
                                    <motion.div
                                        className="btn-glow"
                                        animate={{
                                            opacity: [0.5, 1, 0.5],
                                            scale: [1, 1.05, 1],
                                        }}
                                        transition={{
                                            duration: 2,
                                            repeat: Infinity,
                                            ease: "easeInOut"
                                        }}
                                    />
                                </motion.button>

                                {/* Form shine effect */}
                                <motion.div
                                    className="form-shine"
                                    animate={{ x: ['0%', '200%'] }}
                                    transition={{
                                        duration: 3,
                                        repeat: Infinity,
                                        repeatDelay: 2,
                                        ease: "easeInOut"
                                    }}
                                />

                                {submitError && (
                                    <motion.p
                                        initial={{ opacity: 0, y: -8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        style={{ color: '#f87171', fontSize: '0.85rem', marginTop: '0.75rem', textAlign: 'center' }}
                                    >
                                        {submitError}
                                    </motion.p>
                                )}
                                {submitNotice && (
                                    <motion.p
                                        className="contact-form-note"
                                        initial={{ opacity: 0, y: -8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                    >
                                        {submitNotice}
                                    </motion.p>
                                )}
                            </motion.form>
                        </TiltCard>
                        ) : (
                            <div className="contact-pending-card glass-card">
                                <h3>Contact form coming soon</h3>
                                <p>The form is ready to use once Harshit’s public contact details are available.</p>
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default Contact
