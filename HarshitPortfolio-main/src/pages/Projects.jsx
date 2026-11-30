import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import { BiChevronLeft, BiChevronRight } from 'react-icons/bi'
import { projects as projectsData } from '../data/portfolioData'

const Projects = () => {
    const [currentProject, setCurrentProject] = useState(0)
    const [[page, direction], setPage] = useState([0, 0])

    const projects = projectsData;

    const paginate = (newDirection) => {
        const newIndex = currentProject + newDirection;
        if (newIndex >= 0 && newIndex < projects.length) {
            setPage([page + newDirection, newDirection]);
            setCurrentProject(newIndex);
        }
    };

    const goToProject = (index) => {
        const dir = index > currentProject ? 1 : -1;
        setPage([index, dir]);
        setCurrentProject(index);
    };

    const project = projects[currentProject];

    return (
        <section className="projects-section">
            <div className="container">
                {/* Section Header */}
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45 }}
                >
                    <span className="section-tag">MBA WORK</span>
                    <h2 className="section-title">Business Projects &amp; Case Studies</h2>
                </motion.div>

                {/* Project Showcase */}
                <div className="project-showcase-layout">
                    {/* Left — Project Image */}
                    <div className="project-visual">
                        <AnimatePresence mode="wait" custom={direction}>
                            <motion.div
                                key={currentProject}
                                className="project-img-card"
                                custom={direction}
                                initial={{ opacity: 0, x: direction > 0 ? 80 : -80, scale: 0.95 }}
                                animate={{ opacity: 1, x: 0, scale: 1 }}
                                exit={{ opacity: 0, x: direction < 0 ? 80 : -80, scale: 0.95 }}
                                transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                            >
                                <img
                                    src={project.image}
                                    alt={project.imageAlt}
                                    className="project-showcase-img"
                                    onError={(e) => {
                                        e.currentTarget.src = '/project-fallback.svg';
                                    }}
                                />
                                <div className="project-img-overlay" />
                                <a
                                    className="project-image-credit"
                                    href={project.imageSource}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="View illustrative stock photo source on Pexels"
                                >
                                    Illustrative stock photo · Pexels
                                </a>

                                {/* Project number overlay */}
                                <span className="project-big-num">
                                    {String(currentProject + 1).padStart(2, '0')}
                                </span>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Right — Project Details */}
                    <div className="project-details">
                        <AnimatePresence mode="wait" custom={direction}>
                            <motion.div
                                key={currentProject}
                                className="project-detail-content"
                                custom={direction}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -30 }}
                                transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                            >
                                <div className="project-meta-row">
                                    <span className="project-index">
                                        Portfolio Item {String(currentProject + 1).padStart(2, '0')}
                                    </span>
                                    <span className="project-divider-dot" />
                                    <span className="project-count">of {String(projects.length).padStart(2, '0')}</span>
                                </div>

                                <h3 className="project-name">{project.title}</h3>
                                <p className="project-desc">{project.description}</p>

                                {/* Project focus areas */}
                                <div className="project-tech-row">
                                    {project.tech.map((tech, idx) => (
                                        <motion.span
                                            key={`${currentProject}-${idx}`}
                                            className="project-tech-chip"
                                            initial={{ opacity: 0, scale: 0 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: idx * 0.04, type: "spring", stiffness: 320, damping: 20 }}
                                        >
                                            {tech}
                                        </motion.span>
                                    ))}
                                </div>

                                {(project.liveUrl || project.githubUrl) && (
                                    <div className="project-actions">
                                        {project.liveUrl && (
                                            <motion.a
                                                href={project.liveUrl}
                                                className="project-btn project-btn-primary"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                            >
                                                <FaExternalLinkAlt size={14} />
                                                <span>View Project</span>
                                            </motion.a>
                                        )}
                                        {project.githubUrl && (
                                            <motion.a
                                                href={project.githubUrl}
                                                className="project-btn project-btn-outline"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                            >
                                                <FaGithub size={16} />
                                                <span>More Details</span>
                                            </motion.a>
                                        )}
                                    </div>
                                )}
                            </motion.div>
                        </AnimatePresence>

                        {/* Navigation */}
                        <div className="project-nav-bar">
                            <div className="project-nav-btns">
                                <motion.button
                                    className={`pnav-btn ${currentProject === 0 ? 'disabled' : ''}`}
                                    onClick={() => paginate(-1)}
                                    disabled={currentProject === 0}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                >
                                    <BiChevronLeft size={22} />
                                </motion.button>
                                <motion.button
                                    className={`pnav-btn ${currentProject === projects.length - 1 ? 'disabled' : ''}`}
                                    onClick={() => paginate(1)}
                                    disabled={currentProject === projects.length - 1}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                >
                                    <BiChevronRight size={22} />
                                </motion.button>
                            </div>

                            {/* Progress dots */}
                            <div className="project-progress">
                                {projects.map((_, idx) => (
                                    <motion.button
                                        key={idx}
                                        className={`progress-pip ${idx === currentProject ? 'active' : ''}`}
                                        onClick={() => goToProject(idx)}
                                        animate={{
                                            width: idx === currentProject ? 28 : 8,
                                            background: idx === currentProject
                                                ? 'var(--accent-color)'
                                                : 'rgba(255,255,255,0.2)',
                                        }}
                                        transition={{ duration: 0.3 }}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Projects
