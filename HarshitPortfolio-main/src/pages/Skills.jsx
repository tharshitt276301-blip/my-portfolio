import { motion } from 'framer-motion'
import { useState } from 'react'
import { sectionSubtitles, skillsData } from '../data/portfolioData'

const SkillBadge = ({ skill, index, categoryIndex, compact = false }) => {
    const [isHovered, setIsHovered] = useState(false)
    const revealDelay = Math.min(0.02 * index + categoryIndex * 0.04, 0.28)

    return (
        <motion.div
            className={`skill-chip${compact ? ' skill-chip-compact' : ''}`}
            initial={{ opacity: 0, scale: 0.88, y: 16 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
                delay: revealDelay,
                type: 'spring',
                stiffness: 260,
                damping: 20
            }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            whileHover={{
                y: -6,
                boxShadow: '0 12px 30px rgba(var(--accent-rgb), 0.25)',
            }}
            whileTap={{ scale: 0.95 }}
        >
            <span className="skill-chip-name">{skill}</span>
            <motion.div
                className="skill-chip-shine"
                initial={{ x: '-100%' }}
                whileHover={{ x: '200%' }}
                transition={{ duration: 0.5 }}
            />
        </motion.div>
    )
}

const categoryData = [
    {
        category: 'Business Areas',
        emoji: '📊',
        gradient: 'linear-gradient(135deg, #0f766e 0%, #14b8a6 100%)',
        accent: '#14b8a6',
        skills: skillsData.businessAreas
    },
    {
        category: 'Professional Skills',
        emoji: '🤝',
        gradient: 'linear-gradient(135deg, #0f766e 0%, #2dd4bf 100%)',
        accent: '#2dd4bf',
        compact: true,
        skills: skillsData.professionalSkills
    },
    {
        category: 'Technical Skills',
        emoji: '🧰',
        gradient: 'linear-gradient(135deg, #0e7490 0%, #22d3ee 100%)',
        accent: '#22d3ee',
        skills: skillsData.technicalSkills
    },
    {
        category: 'Languages',
        emoji: '🌐',
        gradient: 'linear-gradient(135deg, #0f766e 0%, #5eead4 100%)',
        accent: '#5eead4',
        skills: skillsData.languages
    },
    {
        category: 'Currently Learning',
        emoji: '🎯',
        gradient: 'linear-gradient(135deg, #115e59 0%, #14b8a6 100%)',
        accent: '#14b8a6',
        skills: skillsData.learningGoals
    }
]

const Skills = () => {
    return (
        <section className="skills-section">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45 }}
                >
                    <span className="section-tag">BUSINESS & PROFESSIONAL</span>
                    <h2 className="section-title">Skills</h2>
                    <p className="section-subtitle">{sectionSubtitles.skills}</p>
                </motion.div>

                <div className="skills-bento">
                    {categoryData.map((cat, catIdx) => (
                        <motion.div
                            key={cat.category}
                            className={`bento-card bento-${cat.category.toLowerCase().replace(/\s+/g, '-')}`}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-20px' }}
                            transition={{ delay: Math.min(catIdx * 0.05, 0.2), duration: 0.4 }}
                            whileHover={{
                                borderColor: `${cat.accent}40`,
                                boxShadow: `0 8px 40px ${cat.accent}15`,
                            }}
                        >
                            <div className="bento-header">
                                <span className="bento-emoji">{cat.emoji}</span>
                                <h3 className="bento-title" style={{
                                    background: cat.gradient,
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundClip: 'text',
                                }}>
                                    {cat.category}
                                </h3>
                                <span className="bento-count">{cat.skills.length} skills</span>
                            </div>

                            <div className="bento-chips">
                                {cat.skills.map((skill, idx) => (
                                    <SkillBadge
                                        key={skill}
                                        skill={skill}
                                        index={idx}
                                        categoryIndex={catIdx}
                                        compact={cat.compact}
                                    />
                                ))}
                            </div>

                            <div className="bento-accent" style={{ background: cat.gradient }} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Skills
