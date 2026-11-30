import { motion } from 'framer-motion'

// Optimized circle expand using scale transform (GPU accelerated)
// Much smoother than clipPath which causes repaints

// Content animation - simple fade and scale
const contentVariants = {
    initial: {
        opacity: 0,
    },
    enter: {
        opacity: 1,
        transition: {
            duration: 0.4,
            ease: [0.4, 0, 0.2, 1],
            delay: 0.2,
        }
    },
    exit: {
        opacity: 0,
        transition: {
            duration: 0.2,
            ease: [0.4, 0, 0.2, 1],
        }
    }
}

// Skip initial content animation
const skipInitialContentVariants = {
    initial: {
        opacity: 1,
    },
    enter: {
        opacity: 1,
    },
    exit: {
        opacity: 0,
        transition: {
            duration: 0.2,
            ease: [0.4, 0, 0.2, 1],
        }
    }
}

const PageTransition = ({ children, skipInitial = false }) => {
    if (skipInitial) {
        return (
            <motion.div
                initial="initial"
                animate="enter"
                exit="exit"
                variants={skipInitialContentVariants}
                className="page-transition-wrapper"
            >
                {children}
            </motion.div>
        )
    }

    return (
        <>
            {/* Optimized circle overlay using scale (GPU accelerated) */}
            <motion.div
                style={{
                    position: 'fixed',
                    top: '50%',
                    left: '50%',
                    width: '200vmax',
                    height: '200vmax',
                    marginTop: '-100vmax',
                    marginLeft: '-100vmax',
                    borderRadius: '50%',
                    background: 'var(--accent-color)',
                    zIndex: 9999,
                    pointerEvents: 'none',
                }}
                initial={{ scale: 1, opacity: 1 }}
                animate={{ scale: 0, opacity: 0 }}
                exit={{ scale: 1, opacity: 1 }}
                transition={{
                    scale: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
                    opacity: { duration: 0.4, ease: 'easeOut', delay: 0.1 },
                }}
            />

            {/* Single ripple ring for accent */}
            <motion.div
                style={{
                    position: 'fixed',
                    top: '50%',
                    left: '50%',
                    width: '80px',
                    height: '80px',
                    marginTop: '-40px',
                    marginLeft: '-40px',
                    borderRadius: '50%',
                    border: '3px solid var(--accent-color)',
                    pointerEvents: 'none',
                    zIndex: 9998,
                }}
                initial={{ scale: 0, opacity: 1 }}
                animate={{ scale: 15, opacity: 0 }}
                transition={{
                    duration: 0.6,
                    ease: [0.4, 0, 0.2, 1],
                }}
            />

            {/* Center glow */}
            <motion.div
                style={{
                    position: 'fixed',
                    top: '50%',
                    left: '50%',
                    width: '100px',
                    height: '100px',
                    marginTop: '-50px',
                    marginLeft: '-50px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(var(--accent-rgb), 0.8), transparent 70%)',
                    pointerEvents: 'none',
                    zIndex: 9997,
                }}
                initial={{ scale: 0, opacity: 1 }}
                animate={{ scale: 8, opacity: 0 }}
                transition={{
                    duration: 0.5,
                    ease: 'easeOut',
                }}
            />

            {/* Content */}
            <motion.div
                initial="initial"
                animate="enter"
                exit="exit"
                variants={contentVariants}
                className="page-transition-wrapper"
            >
                {children}
            </motion.div>
        </>
    )
}

export default PageTransition
