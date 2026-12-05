import React, { useRef, useEffect } from 'react';
import './Home.css';
import TCIImage from '../assets/tci-logo.png';
import SIGImage from '../assets/sig-logo.svg';
import AkunaImage from '../assets/akuna-logo.svg';
import OCLCImage from '../assets/oclc-logo.png';
import { Parallax } from 'react-parallax';

import EmailLogoWhite from '../assets/email-logo-white.png';
import EmailLogoBlack from '../assets/email-logo-black.png';
import GitHubLogoWhite from '../assets/github-logo-white.png';
import GitHubLogoBlack from '../assets/github-logo-black.png';
import LinkedInLogoWhite from '../assets/linkedin-logo-white.png';
import LinkedInLogoBlack from '../assets/linkedin-logo-black.png';

import TechCarousel from '../components/TechCarousel/TechCarousel';

function Home({ theme }) {
  const emailRef = useRef(null);
  const githubRef = useRef(null);
  const linkedinRef = useRef(null);

  const isLightMode = theme === 'light-mode' || theme === 'chess-theme';
  const emailLogo = isLightMode ? EmailLogoBlack : EmailLogoWhite;
  const githubLogo = isLightMode ? GitHubLogoBlack : GitHubLogoWhite;
  const linkedinLogo = isLightMode ? LinkedInLogoBlack : LinkedInLogoWhite;

  useEffect(() => {
    if (emailRef.current) emailRef.current.style.opacity = 1;
    if (githubRef.current) githubRef.current.style.opacity = 1;
    if (linkedinRef.current) linkedinRef.current.style.opacity = 1;
  }, [theme]);

  return (
    <Parallax bgImage="../assets/background.jpg" strength={500} className="home-parallax">
      <div className="home">
        <div className="home-header" data-aos="fade-up">
          <h1>Karthik Kallam</h1>
        </div>

        {/* Social Links */}
        <div className="home-links" data-aos="fade-left">
          <a href="mailto:kallamkkr@gmail.com" className="home-link" ref={emailRef}>
            <img src={emailLogo} alt="Email Logo" className="link-logo" />
          </a>
          <a href="https://github.com/karthikkallam" className="home-link" ref={githubRef}>
            <img src={githubLogo} alt="GitHub Logo" className="link-logo" />
          </a>
          <a href="https://www.linkedin.com/in/karthikkallam/" target="_blank" rel="noopener noreferrer" className="home-link" ref={linkedinRef}>
            <img src={linkedinLogo} alt="LinkedIn Logo" className="link-logo" />
          </a>
        </div>

        {/* Work Experience */}
        <section className="experience-section" aria-labelledby="experience-heading">
          <div className="experience-heading-row">
            <h2 id="experience-heading">Experience</h2>
          </div>
          <div className="experience-list">
            <article className="experience-entry" aria-labelledby="experience-sig">
              <div className="experience-entry-content">
                <div className="experience-logo experience-logo--sig">
                  <img src={SIGImage} alt="Susquehanna International Group (SIG) logo" width="132" height="64" />
                </div>
                <div className="experience-position">
                  <h3 id="experience-sig">Susquehanna International Group (SIG)</h3>
                  <p className="experience-role">Quantitative Trading Intern</p>
                </div>
                <p className="experience-dates">Jun 2026 – Aug 2026</p>
              </div>
            </article>
            <article className="experience-entry" aria-labelledby="experience-akuna">
              <div className="experience-entry-content">
                <div className="experience-logo experience-logo--akuna">
                  <img src={AkunaImage} alt="Akuna Capital logo" width="132" height="64" />
                </div>
                <div className="experience-position">
                  <h3 id="experience-akuna">Akuna Capital</h3>
                  <p className="experience-role">Quantitative Trading Sneak Peek Intern</p>
                </div>
                <p className="experience-dates">Jan 2026</p>
              </div>
            </article>
            <article className="experience-entry" aria-labelledby="experience-oclc">
              <div className="experience-entry-content">
                <div className="experience-logo experience-logo--oclc">
                  <img src={OCLCImage} alt="OCLC logo" width="132" height="64" />
                </div>
                <div className="experience-position">
                  <h3 id="experience-oclc">OCLC</h3>
                  <p className="experience-role">Software Engineering Intern</p>
                </div>
                <p className="experience-dates">May 2025 – Aug 2025</p>
              </div>
            </article>
            <article className="experience-entry" aria-labelledby="experience-tci">
              <div className="experience-entry-content">
                <div className="experience-logo experience-logo--tci">
                  <img src={TCIImage} alt="Technology Consultants Inc. logo" width="132" height="64" />
                </div>
                <div className="experience-position">
                  <h3 id="experience-tci">Technology Consultants Inc.</h3>
                  <p className="experience-role">Software Engineering Intern</p>
                </div>
                <p className="experience-dates">Jun 2024 – Aug 2024</p>
              </div>
            </article>
          </div>
        </section>

        {/* Tech Stack */}
        <div className="tech-heading" data-aos="fade-up">
          <h3>What I work with</h3>
        </div>

        {/* Tech Carousel Container */}
        <div className="tech-carousel-container" data-aos="fade-up">
          <TechCarousel />
        </div>
      </div>
    </Parallax>
  );
}

export default Home;
