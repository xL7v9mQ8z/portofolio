import React, { useEffect } from "react";
import "./App.css";
import Header from "./components/portfolio/Header";
import Hero from "./components/portfolio/Hero";
import About from "./components/portfolio/About";
import Education from "./components/portfolio/Education";
import Skills from "./components/portfolio/Skills";
import Projects from "./components/portfolio/Projects";
import Certificates from "./components/portfolio/Certificates";
import Experience from "./components/portfolio/Experience";
import Contact from "./components/portfolio/Contact";
import Footer from "./components/portfolio/Footer";
import GlobeAnimation from "./components/portfolio/GlobeAnimation";

import { initScrollAnimations } from "./utils/animations";

function App() {
    useEffect(() => {
        const cleanup = initScrollAnimations();
        return () => cleanup();
    }, []);

    return (
        <div className="App flex flex-col min-h-screen overflow-x-hidden">
            <div className="bg-grid absolute inset-0 z-0 pointer-events-none"></div>

            <div className="flex w-full flex-grow relative">
                {/* Full Screen Globe Animation Pane */}
                <div id="animation-pane" className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
                    <GlobeAnimation />
                </div>

                {/* Left 2/3 Content Wrapper */}
                <div id="content-pane" className="w-full lg:w-2/3 relative z-20">
                    <Header />
                    <main>
                        <Hero />
                        <About />
                        <Education />
                        <Skills />
                        <Projects />
                        <Certificates />
                        <Experience />
                        <Contact />
                    </main>
                </div>
            </div>

            {/* Footer placed outside to span 100% width fully to the right */}
            <div className="w-full relative z-40">
                <Footer />
            </div>
        </div>
    );
}

export default App;