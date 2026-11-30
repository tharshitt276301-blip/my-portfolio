import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

// Enhanced Floating Orbs - glass morphism orbs that drift and glow
const FloatingParticles = () => {
    const [orbs] = useState(() =>
        Array.from({ length: 10 }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 6 + 2,
            duration: Math.random() * 15 + 10,
            delay: Math.random() * 8,
            opacity: Math.random() * 0.4 + 0.1,
            blur: Math.random() * 2 + 1,
        }))
    );

    // Floating geometric shapes
    const [shapes] = useState(() =>
        Array.from({ length: 5 }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 20 + 10,
            duration: Math.random() * 20 + 15,
            delay: Math.random() * 5,
            rotation: Math.random() * 360,
            type: ['circle', 'diamond', 'ring'][Math.floor(Math.random() * 3)],
        }))
    );

    return (
        <div className="global-particles">
            {/* Glowing orbs */}
            {orbs.map((orb) => (
                <motion.div
                    key={orb.id}
                    className="global-particle glow-orb"
                    style={{
                        left: `${orb.x}%`,
                        top: `${orb.y}%`,
                        width: orb.size,
                        height: orb.size,
                        filter: `blur(${orb.blur}px)`,
                        willChange: 'transform, opacity',
                    }}
                    animate={{
                        y: [0, -60, 20, -40, 0],
                        x: [0, Math.random() * 40 - 20, Math.random() * 30 - 15, 0],
                        opacity: [orb.opacity, orb.opacity * 2, orb.opacity * 0.5, orb.opacity * 1.5, orb.opacity],
                        scale: [1, 1.5, 0.8, 1.3, 1],
                    }}
                    transition={{
                        duration: orb.duration,
                        repeat: Infinity,
                        delay: orb.delay,
                        ease: "easeInOut",
                    }}
                />
            ))}

            {/* Floating geometric shapes */}
            {shapes.map((shape) => (
                <motion.div
                    key={`shape-${shape.id}`}
                    className={`floating-shape shape-${shape.type}`}
                    style={{
                        left: `${shape.x}%`,
                        top: `${shape.y}%`,
                        width: shape.size,
                        height: shape.size,
                    }}
                    animate={{
                        y: [0, -80, 30, -50, 0],
                        x: [0, 30, -20, 15, 0],
                        rotate: [shape.rotation, shape.rotation + 360],
                        opacity: [0.05, 0.15, 0.05],
                    }}
                    transition={{
                        duration: shape.duration,
                        repeat: Infinity,
                        delay: shape.delay,
                        ease: "linear",
                    }}
                />
            ))}
        </div>
    );
};

export default FloatingParticles;
