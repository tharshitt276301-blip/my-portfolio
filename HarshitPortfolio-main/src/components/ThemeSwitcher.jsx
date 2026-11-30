import { useState } from "react";
import { FaPalette } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const themes = [
    { name: "Teal", color: "#14b8a6", rgb: "20, 184, 166" },
    { name: "Cyan", color: "#00e5ff", rgb: "0, 229, 255" },
    { name: "Emerald", color: "#00ff9d", rgb: "0, 255, 157" },
    { name: "Sunset", color: "#ff9100", rgb: "255, 145, 0" },
    { name: "Rose", color: "#f43f5e", rgb: "244, 63, 94" },
];

const ThemeSwitcher = () => {
    const [isOpen, setIsOpen] = useState(false);

    const setTheme = (theme) => {
        document.documentElement.style.setProperty("--accent-color", theme.color);
        document.documentElement.style.setProperty("--accent-rgb", theme.rgb);
        setIsOpen(false);
    };

    return (
        <div
            className="theme-switcher"
            style={{ position: "relative" }}
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
        >
            <button
                style={{
                    background: "transparent",
                    border: "none",
                    color: "var(--text-primary)",
                    cursor: "pointer",
                    fontSize: "1.2rem",
                    padding: "0.5rem",
                    display: "flex",
                    alignItems: "center",
                }}
                onClick={() => setIsOpen(!isOpen)}
            >
                <FaPalette />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        style={{
                            position: "absolute",
                            top: "100%",
                            right: 0,
                            background: "rgba(18, 18, 30, 0.9)",
                            backdropFilter: "blur(16px)",
                            border: "1px solid rgba(255, 255, 255, 0.08)",
                            borderRadius: "12px",
                            padding: "0.5rem",
                            display: "flex",
                            flexDirection: "column",
                            gap: "0.25rem",
                            zIndex: 1000,
                            minWidth: "140px",
                        }}
                    >
                        {themes.map((theme) => (
                            <button
                                key={theme.name}
                                onClick={() => setTheme(theme)}
                                style={{
                                    background: "transparent",
                                    border: "none",
                                    color: "var(--text-primary)",
                                    cursor: "pointer",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "0.6rem",
                                    padding: "0.5rem 0.7rem",
                                    borderRadius: "8px",
                                    transition: "background 0.2s",
                                    fontSize: "0.85rem",
                                }}
                                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255, 255, 255, 0.08)")}
                                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                            >
                                <div
                                    style={{
                                        width: "14px",
                                        height: "14px",
                                        borderRadius: "50%",
                                        backgroundColor: theme.color,
                                        boxShadow: `0 0 8px ${theme.color}60`,
                                    }}
                                ></div>
                                {theme.name}
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ThemeSwitcher;
