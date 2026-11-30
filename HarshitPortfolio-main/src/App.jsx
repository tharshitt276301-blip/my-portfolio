import { useEffect } from 'react'
import Layout from './components/Layout'
import Home from './pages/Home'
import Skills from './pages/Skills'
import Projects from './pages/Projects'
import Education from './pages/Education'
import Certificates from './pages/Certificates'
import Achievements from './pages/Achievements'
import Contact from './pages/Contact'
import './App.css'

function App() {
    useEffect(() => {
        // Prevent browser from restoring previous scroll position
        if ('scrollRestoration' in history) {
            history.scrollRestoration = 'manual';
        }
        // Force scroll to top on mount
        window.scrollTo(0, 0);
    }, []);

    return (
        <Layout>
            <div id="home">
                <Home />
            </div>
            <div id="skills">
                <Skills />
            </div>
            <div id="projects">
                <Projects />
            </div>
            <div id="education">
                <Education />
            </div>
            <div id="certificates">
                <Certificates />
            </div>
            <div id="achievements">
                <Achievements />
            </div>
            <div id="contact">
                <Contact />
            </div>
        </Layout>
    )
}

export default App
