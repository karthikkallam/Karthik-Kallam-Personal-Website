import React, { useRef, useEffect } from 'react';
import './Home.css';
import TCIImage from '../assets/tci-logo.png';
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

  const isLightMode = theme === 'light-mode';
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
          <p className="centered-title">Software Engineer | Computer Science & Statistics</p>
        </div>

        {/* Social Links */}
        <div className="home-links" data-aos="fade-left">
          <a href="mailto:kallamkkr@gmail.com" className="home-link" ref={emailRef}>
            <img src={emailLogo} alt="Email Logo" className="link-logo" />
          </a>
          <a href="https://github.com/karthikkallam" className="home-link" ref={githubRef}>
            <img src={githubLogo} alt="GitHub Logo" className="link-logo" />
          </a>
          <a href="https://www.linkedin.com/in/karthikkallam" target="_blank" rel="noopener noreferrer" className="home-link" ref={linkedinRef}>
            <img src={linkedinLogo} alt="LinkedIn Logo" className="link-logo" />
          </a>
        </div>

        {/* Work Experience */}
        <div className="work-experience-section" data-aos="fade-up">
          <h3>Experience</h3>
          <div className="work-item" data-aos="fade-right">
            <img src={TCIImage} alt="TCI Logo" className="company-logo" />
            <div className="work-details">
              <p className="company-name">Technology Consultants Incorporated</p>
              <p className="job-title">Software Engineer Intern</p>
              <p className="work-date">May 2024 — Aug 2024</p>
            </div>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="tech-heading" data-aos="fade-up">
          <h3>What I work with</h3>
        </div>

        {/* Tech Carousel Container */}
        <div className="tech-carousel-container" data-aos="fade-up">
          <TechCarousel
            techList={[
              'React',
              'NextJS',
              'TypeScript',
              'JavaScript',
              'HTML',
              'CSS',
              'Vite',
              'Angular',
              'NodeJS',
              'Express',
              'FastAPI',
              'Flask',
              'Python',
              'Pytorch',
              'SQL',
              'PostgreSQL',
              'Docker',
              'Git',
              'C++',
              'Java',
              'C#',
              'Unity',
              'R',
              'Rust',
            ]}
          />
        </div>
      </div>
    </Parallax>
  );
}

export default Home;
