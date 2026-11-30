import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const AnimatedBackground = () => {
    const canvasRef = useRef(null);
    const mouseRef = useRef({ x: 0, y: 0 });
    const animationRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        // Aurora / Nebula nodes
        const nodes = [];
        const nodeCount = 6;
        for (let i = 0; i < nodeCount; i++) {
            nodes.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.4,
                vy: (Math.random() - 0.5) * 0.4,
                radius: Math.random() * 250 + 150,
                hueOffset: Math.random() * 60,
                phase: Math.random() * Math.PI * 2,
            });
        }

        // Starfield
        const stars = Array.from({ length: 120 }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 1.5 + 0.5,
            twinkleSpeed: Math.random() * 0.02 + 0.005,
            twinklePhase: Math.random() * Math.PI * 2,
        }));

        const handleMouseMove = (e) => {
            mouseRef.current = { x: e.clientX, y: e.clientY };
        };
        window.addEventListener('mousemove', handleMouseMove);

        // Get accent color from CSS once, not every frame
        let accentRgb = getComputedStyle(document.documentElement)
            .getPropertyValue('--accent-rgb')
            .trim()
            .split(',')
            .map(Number);

        // Highly performant observer to watch for theme color swaps
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.attributeName === 'style') {
                    const newRgb = document.documentElement.style.getPropertyValue('--accent-rgb');
                    if (newRgb) {
                        accentRgb = newRgb.trim().split(',').map(Number);
                    }
                }
            });
        });
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });

        let time = 0;

        const animate = () => {
            time += 0.005;
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Dark base
            ctx.fillStyle = '#0a0a0f';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Draw stars
            stars.forEach(star => {
                const twinkle = Math.sin(time * 20 * star.twinkleSpeed + star.twinklePhase);
                const alpha = 0.3 + twinkle * 0.4;
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0, alpha)})`;
                ctx.fill();
            });

            // Update and draw aurora nodes
            nodes.forEach((node, i) => {
                // Move nodes
                node.x += node.vx;
                node.y += node.vy;
                node.phase += 0.003;

                // Mouse interaction
                const dx = mouseRef.current.x - node.x;
                const dy = mouseRef.current.y - node.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 400) {
                    node.x += dx * 0.001;
                    node.y += dy * 0.001;
                }

                // Bounce off edges
                if (node.x < -100 || node.x > canvas.width + 100) node.vx *= -1;
                if (node.y < -100 || node.y > canvas.height + 100) node.vy *= -1;

                // Pulsating radius
                const currentRadius = node.radius + Math.sin(node.phase) * 40;

                // Create gradient
                const gradient = ctx.createRadialGradient(
                    node.x, node.y, 0,
                    node.x, node.y, currentRadius
                );

                const r = accentRgb[0] || 191;
                const g = accentRgb[1] || 64;
                const b = accentRgb[2] || 191;

                // Mix with different hue shifts for variety
                const hueShift = node.hueOffset;
                const r2 = Math.min(255, r + hueShift);
                const g2 = Math.min(255, g + hueShift * 0.5);
                const b2 = Math.min(255, b - hueShift * 0.3);

                gradient.addColorStop(0, `rgba(${r2}, ${g2}, ${b2}, 0.12)`);
                gradient.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, 0.05)`);
                gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

                ctx.beginPath();
                ctx.arc(node.x, node.y, currentRadius, 0, Math.PI * 2);
                ctx.fillStyle = gradient;
                ctx.fill();
            });

            // Draw connecting lines between close nodes (constellation effect)
            ctx.strokeStyle = `rgba(${accentRgb[0] || 191}, ${accentRgb[1] || 64}, ${accentRgb[2] || 191}, 0.04)`;
            ctx.lineWidth = 1;
            for (let i = 0; i < nodes.length; i++) {
                for (let j = i + 1; j < nodes.length; j++) {
                    const dx = nodes[i].x - nodes[j].x;
                    const dy = nodes[i].y - nodes[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 500) {
                        ctx.beginPath();
                        ctx.moveTo(nodes[i].x, nodes[i].y);
                        ctx.lineTo(nodes[j].x, nodes[j].y);
                        ctx.stroke();
                    }
                }
            }
            animationRef.current = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            cancelAnimationFrame(animationRef.current);
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', handleMouseMove);
            observer.disconnect();
        };
    }, []);

    return (
        <div className="animated-background">
            <canvas
                ref={canvasRef}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    zIndex: -1,
                }}
            />
            {/* Mesh gradient overlays */}
            <motion.div
                className="mesh-gradient mesh-1"
                animate={{
                    x: [0, 30, -20, 0],
                    y: [0, -40, 20, 0],
                    scale: [1, 1.1, 0.95, 1],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />
            <motion.div
                className="mesh-gradient mesh-2"
                animate={{
                    x: [0, -40, 30, 0],
                    y: [0, 20, -30, 0],
                    scale: [1, 0.9, 1.1, 1],
                }}
                transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />
            <div className="grid-overlay"></div>
            <div className="vignette-overlay"></div>
            <div className="noise-overlay"></div>
        </div>
    );
};

export default AnimatedBackground;
