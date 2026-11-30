import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// SAME animations as PageTransition.jsx
const curtainVariants = {
    initial: {
        scaleX: 1,
    },
    enter: (i) => ({
        scaleX: 0,
        transition: {
            duration: 0.5,
            ease: [0.4, 0, 0.2, 1],
            delay: i * 0.06,
        }
    }),
}

const particleVariants = {
    initial: {
        opacity: 0,
        scale: 0,
    },
    enter: (i) => ({
        opacity: [0, 0.8, 0],
        scale: [0, 1, 0],
        y: [0, -80],
        transition: {
            duration: 0.6,
            ease: 'easeOut',
            delay: i * 0.03,
        }
    }),
}

const streakVariants = {
    initial: {
        scaleX: 0,
        opacity: 0,
    },
    enter: (i) => ({
        scaleX: [0, 1, 0],
        opacity: [0, 1, 0],
        transition: {
            duration: 0.5,
            ease: [0.4, 0, 0.2, 1],
            delay: i * 0.05,
        }
    }),
}

// SAME curtain configs as PageTransition.jsx
const curtainConfigs = [
    { opacity: 0.95, origin: 'left' },
    { opacity: 0.85, origin: 'right' },
    { opacity: 0.7, origin: 'left' },
]

export const LoadingScreen = ({ onComplete }) => {
    const [text, setText] = useState('');
    const [isExiting, setIsExiting] = useState(false);
    const fullText = "< Welcome To My Portfolio />";

    useEffect(() => {
        let index = 0;
        const interval = setInterval(() => {
            setText(fullText.substring(0, index));
            index++;

            if (index > fullText.length) {
                clearInterval(interval);
                setTimeout(() => {
                    setIsExiting(true);
                    setTimeout(() => {
                        onComplete();
                    }, 700);
                }, 500);
            }
        }, 100);

        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <div className="loading-screen">
            {/* Loading content - visible until exit */}
            {!isExiting && (
                <motion.div
                    className="loading-content"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="loading-text">{text}<span className="cursor">|</span></div>
                    <div className="loading-bar-container">
                        <div className="loading-bar"></div>
                    </div>
                </motion.div>
            )}

            {/* SAME transition animation as PageTransition.jsx */}
            {isExiting && (
                <>
                    {/* Curtain panels - SAME as PageTransition */}
                    {curtainConfigs.map((config, i) => (
                        <motion.div
                            key={i}
                            className="page-curtain"
                            style={{
                                background: `rgba(var(--accent-rgb), ${config.opacity})`,
                                zIndex: 9999 - i,
                                transformOrigin: config.origin,
                                willChange: 'transform',
                            }}
                            custom={i}
                            initial="initial"
                            animate="enter"
                            variants={curtainVariants}
                        />
                    ))}

                    {/* Light streaks - SAME as PageTransition */}
                    {[...Array(2)].map((_, i) => (
                        <motion.div
                            key={`streak-${i}`}
                            className="transition-streak"
                            style={{
                                top: `${35 + i * 30}%`,
                                transformOrigin: i % 2 === 0 ? 'left' : 'right',
                                willChange: 'transform, opacity',
                            }}
                            custom={i}
                            initial="initial"
                            animate="enter"
                            variants={streakVariants}
                        />
                    ))}

                    {/* Particles - SAME as PageTransition */}
                    {[...Array(4)].map((_, i) => (
                        <motion.div
                            key={`particle-${i}`}
                            className="transition-particle"
                            style={{
                                left: `${20 + i * 20}%`,
                                top: '50%',
                                willChange: 'transform, opacity',
                            }}
                            custom={i}
                            initial="initial"
                            animate="enter"
                            variants={particleVariants}
                        />
                    ))}
                </>
            )}
        </div>
    );
};
