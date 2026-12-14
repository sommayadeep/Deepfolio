import {
  lazy,
  PropsWithChildren,
  Suspense,
  useEffect,
  useRef,
  useState,
} from "react";
import About from "./About";
import Career from "./Career";
import Contact from "./Contact";
import Cursor from "./Cursor";
import Landing from "./Landing";
import Navbar from "./Navbar";
import SocialIcons from "./SocialIcons";
import WhatIDo from "./WhatIDo";
import Work from "./Work";
import setSplitText from "./utils/splitText";

const TechStack = lazy(() => import("./TechStack"));
const techStackFallback = (
  <div className="techstack" aria-labelledby="techstack-title">
    <h2 id="techstack-title">My Tech Stack</h2>
  </div>
);
const mobileTechStack = [
  { name: "React", image: "/images/react2.webp" },
  { name: "Next.js", image: "/images/next2.webp" },
  { name: "Node.js", image: "/images/node2.webp" },
  { name: "Express", image: "/images/express.webp" },
  { name: "MongoDB", image: "/images/mongo.webp" },
  { name: "MySQL", image: "/images/mysql.webp" },
  { name: "TypeScript", image: "/images/typescript.webp" },
  { name: "JavaScript", image: "/images/javascript.webp" },
];

const MainContainer = ({ children }: PropsWithChildren) => {
  const [isDesktopView, setIsDesktopView] = useState<boolean>(
    window.innerWidth > 1024
  );
  const [showCursor, setShowCursor] = useState<boolean>(
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
  );
  const [shouldLoadTechStack, setShouldLoadTechStack] = useState(false);
  const techStackTriggerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let resizeTimeout: ReturnType<typeof window.setTimeout> | null = null;

    const syncLayout = () => {
      setSplitText();
      setIsDesktopView(window.innerWidth > 1024);
      setShowCursor(
        window.matchMedia("(hover: hover) and (pointer: fine)").matches
      );
    };

    const resizeHandler = () => {
      if (resizeTimeout) {
        window.clearTimeout(resizeTimeout);
      }

      resizeTimeout = window.setTimeout(() => {
        syncLayout();
      }, 120);
    };

    syncLayout();
    window.addEventListener("resize", resizeHandler, { passive: true });

    return () => {
      window.removeEventListener("resize", resizeHandler);
      if (resizeTimeout) {
        window.clearTimeout(resizeTimeout);
      }
    };
  }, []);

  useEffect(() => {
    const trigger = techStackTriggerRef.current;
    if (!isDesktopView || shouldLoadTechStack || !trigger) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadTechStack(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px" }
    );

    observer.observe(trigger);
    return () => observer.disconnect();
  }, [isDesktopView, shouldLoadTechStack]);

  return (
    <div className="container-main">
      {showCursor && <Cursor />}
      <Navbar />
      <SocialIcons />
      {isDesktopView && children}
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <div className="container-main">
            <Landing>{!isDesktopView && children}</Landing>
            <About />
            <WhatIDo />
            <Career />
            <Work />
            {isDesktopView ? (
              <div ref={techStackTriggerRef}>
                {shouldLoadTechStack ? (
                  <Suspense fallback={techStackFallback}>
                    <TechStack />
                  </Suspense>
                ) : (
                  techStackFallback
                )}
              </div>
            ) : (
              <section
                className="techstack techstack-mobile"
                aria-labelledby="techstack-title"
              >
                <h2 className="title" id="techstack-title">
                  My Tech Stack
                </h2>
                <ul className="techstack-mobile-grid">
                  {mobileTechStack.map(({ name, image }) => (
                    <li className="techstack-mobile-item" key={name}>
                      <img src={image} alt="" loading="lazy" />
                      <span>{name}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            <Contact />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContainer;
