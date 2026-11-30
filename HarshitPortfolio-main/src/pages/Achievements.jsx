import { motion } from 'framer-motion'
import { achievements, sectionSubtitles } from '../data/portfolioData'

const Achievements = () => (
    <section className="achievements-section">
        <div className="container">
            <motion.div
                className="section-header"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
            >
                <span className="section-tag">MILESTONES</span>
                <h2 className="section-title">Achievements</h2>
                <p className="section-subtitle">{sectionSubtitles.achievements}</p>
            </motion.div>

            <div className="achievements-grid">
                {achievements.map((achievement, index) => (
                    <motion.article
                        key={achievement.title}
                        className="achievement-card glass-card"
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.08, duration: 0.4 }}
                    >
                        <span className="achievement-category">{achievement.category}</span>
                        <h3>{achievement.title}</h3>
                        <p>{achievement.description}</p>
                    </motion.article>
                ))}
            </div>
        </div>
    </section>
)

export default Achievements
