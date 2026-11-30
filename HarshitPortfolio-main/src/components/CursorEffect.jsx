import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const CursorEffect = () => {
    const [isVisible, setIsVisible] = useState(false);
    
    // High performance motion values bypass React state renders
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    // Smooth trailing spring settings
    const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
    const springConfigOuter = { damping: 30, stiffness: 200, mass: 0.8 };

    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);
    
    const cursorXSpringOuter = useSpring(cursorX, springConfigOuter);
    const cursorYSpringOuter = useSpring(cursorY, springConfigOuter);

    useEffect(() => {
        const moveCursor = (e) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
            if (!isVisible) setIsVisible(true);
        };

        const handleMouseLeave = () => setIsVisible(false);

        window.addEventListener('mousemove', moveCursor);
        document.body.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            document.body.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, [cursorX, cursorY, isVisible]);

    if (!isVisible) return null;

    return (
        <div className="custom-cursor-container" style={{ pointerEvents: 'none', zIndex: 9999, position: 'fixed', top: 0, left: 0 }}>
            {/* Inner responsive dot */}
            <motion.div
                className="cursor-dot"
                style={{
                    x: cursorXSpring,
                    y: cursorYSpring,
                    position: 'absolute',
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    backgroundColor: 'var(--accent-color)',
                    transform: 'translate(-50%, -50%)',
                    boxShadow: '0 0 10px rgba(var(--accent-rgb), 0.8)',
                    willChange: 'transform'
                }}
            />
            
            {/* Outer smooth trailing ring */}
            <motion.div
                className="cursor-ring"
                style={{
                    x: cursorXSpringOuter,
                    y: cursorYSpringOuter,
                    position: 'absolute',
                    width: 30,
                    height: 30,
                    borderRadius: '50%',
                    border: '1.5px solid rgba(var(--accent-rgb), 0.5)',
                    transform: 'translate(-50%, -50%)',
                    willChange: 'transform'
                }}
            />
        </div>
    );
};

export default CursorEffect;
