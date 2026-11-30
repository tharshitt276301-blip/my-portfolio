import { motion, AnimatePresence } from 'framer-motion'
import { FaExternalLinkAlt, FaAward, FaClock, FaTag } from 'react-icons/fa'
import { useState } from 'react'
import { certificates as certificatesData, sectionSubtitles } from '../data/portfolioData'

const CertCard = ({ cert, index }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    const getIssuerColor = (name) => {
        const colors = {
            'Udemy': '#ec5252',
            'freeCodeCamp': '#0a0a23',
            'Coursera': '#0056d2',
            'Amazon Web Services': '#ff9900',
            'IBM': '#054ada',
            'LinkedIn Learning': '#0077b5',
            'AWS Training & Certification': '#ff9900',
            'Wingspan': '#0f766e',
            'NPTEL': '#7c3aed',
            'Deloitte / Forage': '#86bc25',
            'Republic of Cyber Sentinels': '#dc2626',
            'IBM via Coursera': '#054ada',
            'University of Colorado via Coursera': '#2563eb',
            'To Be Confirmed': '#64748b',
        };
        return colors[name] || 'var(--accent-color)';
    };

    return (
        <motion.div
            className="cert-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20px" }}
            transition={{ delay: Math.min(index * 0.05, 0.25), duration: 0.4 }}
            whileHover={{
                y: -6,
                boxShadow: "0 16px 48px rgba(var(--accent-rgb), 0.12)",
            }}
            layout
        >
            {/* Image section */}
            <div className="cert-card-img">
                <img
                    src={cert.image}
                    alt={cert.title}
                    onError={(e) => {
                        e.currentTarget.src = '/certificates/certificate-placeholder.svg';
                    }}
                />
                <div className="cert-card-img-overlay">
                    <motion.div
                        className="cert-award-icon"
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 3, repeat: Infinity }}
                    >
                        <FaAward size={28} />
                    </motion.div>
                </div>

                {/* Issuer ribbon */}
                <span
                    className="cert-issuer-badge"
                    style={{ background: getIssuerColor(cert.issuer) }}
                >
                    {cert.issuer}
                </span>
            </div>

            {/* Content */}
            <div className="cert-card-body">
                <h3 className="cert-card-title">{cert.title}</h3>

                <div className="cert-card-meta">
                    <span className="cert-meta-item">
                        <FaClock size={11} />
                        {cert.date}
                    </span>
                    <span className="cert-meta-item">
                        <FaTag size={11} />
                        {cert.category}
                    </span>
                </div>

                {/* Skills */}
                <div className="cert-card-skills">
                    {cert.skills.map((skill, idx) => (
                        <motion.span
                            key={idx}
                            className="cert-skill-pill"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: Math.min(index * 0.03 + idx * 0.025, 0.28), type: "spring", stiffness: 320, damping: 22 }}
                        >
                            {skill}
                        </motion.span>
                    ))}
                </div>

                {/* Expandable description */}
                <AnimatePresence>
                    {isExpanded && (
                        <motion.div
                            className="cert-card-expanded"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <p className="cert-card-desc">{cert.description}</p>
                            {cert.hours && <span className="cert-card-hours">Duration: {cert.hours}</span>}
                            {cert.credentialId && <span className="cert-card-id">ID: {cert.credentialId}</span>}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Footer */}
                <div className="cert-card-footer">
                    <button
                        className="cert-toggle-btn"
                        onClick={() => setIsExpanded(!isExpanded)}
                    >
                        {isExpanded ? 'Show Less' : 'Details'}
                    </button>
                    <motion.a
                        href={cert.link}
                        className="cert-view-btn"
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <FaExternalLinkAlt size={12} />
                        <span>View</span>
                    </motion.a>
                </div>
            </div>
        </motion.div>
    );
};

const Certificates = () => {
    return (
        <section className="certificates-section">
            <div className="container">
                {/* Section Header */}
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45 }}
                >
                    <span className="section-tag">CREDENTIALS</span>
                    <h2 className="section-title">Certificates</h2>
                    <p className="section-subtitle">{sectionSubtitles.certificates}</p>
                </motion.div>

                {/* Certificates Grid */}
                {certificatesData.length > 0 ? (
                    <div className="cert-grid">
                        {certificatesData.map((cert, index) => (
                            <CertCard key={cert.title} cert={cert} index={index} />
                        ))}
                    </div>
                ) : (
                    <div className="cert-empty-state">
                        <p>Certificate details will be added once the exact course title and verification link are confirmed.</p>
                    </div>
                )}
            </div>
        </section>
    )
}

export default Certificates
