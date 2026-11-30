import { motion } from 'framer-motion'
import { education as educationData, sectionSubtitles } from '../data/portfolioData'

const Education = () => {
    const education = educationData;

    return (
        <section className="education-section">
            <div className="container">
                {/* Section Header */}
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45 }}
                >
                    <span className="section-tag">MY JOURNEY</span>
                    <h2 className="section-title">Education</h2>
                    <p className="section-subtitle">{sectionSubtitles.education}</p>
                </motion.div>

                {/* Timeline */}
                <div className="edu-timeline">
                    {/* Vertical line */}
                    <div className="timeline-line" />

                    {education.map((edu, index) => (
                        <motion.div
                            key={index}
                            className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-30px" }}
                            transition={{
                                delay: Math.min(index * 0.08, 0.22),
                                duration: 0.45,
                                type: "spring",
                                stiffness: 120,
                            }}
                        >
                            {/* Timeline dot */}
                            <motion.div
                                className="timeline-dot"
                                style={{ borderColor: edu.color }}
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: Math.min(index * 0.08 + 0.08, 0.28), type: "spring", stiffness: 220, damping: 18 }}
                            >
                                <span className="timeline-emoji">{edu.icon}</span>
                            </motion.div>

                            {/* Card */}
                            <motion.div
                                className="timeline-card"
                                whileHover={{
                                    y: -4,
                                    boxShadow: `0 12px 40px ${edu.color}20`,
                                    borderColor: `${edu.color}40`,
                                }}
                            >
                                {/* Year badge */}
                                <div className="timeline-year" style={{ color: edu.color }}>
                                    {edu.year}
                                </div>

                                <h3 className="timeline-degree">{edu.degree}</h3>
                                <h4 className="timeline-school">{edu.school}</h4>

                                {/* Grade pill */}
                                {edu.grade && (
                                    <div className="timeline-grade-row">
                                        <span className="timeline-grade-pill" style={{
                                            background: `${edu.color}15`,
                                            color: edu.color,
                                            borderColor: `${edu.color}30`,
                                        }}>
                                            {edu.grade}
                                        </span>
                                    </div>
                                )}

                                <p className="timeline-desc">{edu.desc}</p>

                                {/* Bottom accent */}
                                <div className="timeline-card-accent" style={{ background: edu.color }} />
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Education
