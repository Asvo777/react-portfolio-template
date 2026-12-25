import React, {useState, useEffect, useRef} from "react";
import {
  Hero,
  Experience,
  Aboutme,
  Project,
  Contact,
  Navigation,
  Footer,
} from "./components";
import FadeIn from './components/FadeIn';
import './index.scss';
import { siteConfig } from "./config/siteConfig";

function App() {
    const [mode, setMode] = useState<string>('dark');
    const mainContainerRef = useRef<HTMLDivElement>(null);
    const horizontalAccumulatorRef = useRef(0);
    const horizontalLockUntilRef = useRef(0);

    const handleModeChange = () => {
        if (mode === 'dark') {
            setMode('light');
        } else {
            setMode('dark');
        }
    }

    useEffect(() => {
        window.scrollTo({top: 0, left: 0, behavior: 'smooth'});
        mainContainerRef.current?.scrollTo({left: 0, top: 0, behavior: 'smooth'});

        if (siteConfig.scrolling !== "horizontal") {
            return;
        }

        const handleWheel = (event: WheelEvent) => {
            if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
                return;
            }

            const target = event.target instanceof Element ? event.target : null;
            const pane = target?.closest(
                ".horizontal-scroll .section-track > div"
            ) as HTMLElement | null;

            if (pane && pane.scrollHeight > pane.clientHeight) {
                const atTop = pane.scrollTop <= 0;
                const atBottom =
                    pane.scrollTop + pane.clientHeight >= pane.scrollHeight - 1;

                if (
                    (event.deltaY < 0 && !atTop) ||
                    (event.deltaY > 0 && !atBottom)
                ) {
                    horizontalAccumulatorRef.current = 0;
                    return;
                }
            }

            event.preventDefault();

            const now = Date.now();
            if (now < horizontalLockUntilRef.current) {
                horizontalAccumulatorRef.current = 0;
                return;
            }

            horizontalAccumulatorRef.current += event.deltaY;
            const horizontalThreshold = 500;

            if (Math.abs(horizontalAccumulatorRef.current) < horizontalThreshold) {
                return;
            }

            const direction = horizontalAccumulatorRef.current > 0 ? 1 : -1;
            horizontalAccumulatorRef.current = 0;
            horizontalLockUntilRef.current = now + 700;
            mainContainerRef.current?.scrollBy({
                left: direction * window.innerWidth,
                behavior: "smooth",
            });
        };

        window.addEventListener("wheel", handleWheel, { passive: false });
        return () => window.removeEventListener("wheel", handleWheel);
      }, []);

    return (
    <div ref={mainContainerRef} className={`main-container ${siteConfig.scrolling}-scroll ${mode === 'dark' ? 'dark-mode' : 'light-mode'}`}>
        <Navigation parentToChild={{mode}} modeChange={handleModeChange}/>
        <FadeIn className="section-track" transitionDuration={700}>
            <Hero/>
            <Aboutme/>
            {siteConfig.experienceVisible && <Experience />}
            <Project/>
            {siteConfig.scrolling === "horizontal" ? (
                <div className="contact-section">
                    <Contact />
                    <Footer />
                </div>
            ) : (
                <Contact />
            )}
        </FadeIn>
        {siteConfig.scrolling === "vertical" && <Footer />}
    </div>
    );
}

export default App;