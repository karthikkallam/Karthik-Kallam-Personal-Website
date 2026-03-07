import React from 'react';
import './Projects.css';

function Projects() {
  const projects = [
    {
      title: 'IMC Prosperity 3 \u2014 Algorithmic Trading',
      description: 'Competed in the IMC Prosperity 3 global trading challenge, building algorithmic trading strategies in Python. Implemented product-specific approaches including mean reversion, order book imbalance strategies, and advanced inventory management with take-profit and stop-loss mechanisms. Used Bayesian optimization with Gaussian Processes for parameter tuning.',
      technologies: 'Python \u2022 Bayesian Optimization \u2022 Algorithmic Trading',
      icon: '../assets/icons/data-analysis-icon.png',
    },

    {
      title: 'Coinbase Q3 2025 Financial Model',
      description: 'Built a comprehensive financial forecast model for Coinbase\'s Q3 2025 earnings, projecting $1,734M revenue across transaction revenue, subscriptions & services, and other revenue streams. Incorporated detailed assumptions from 10-Q filings, USDC attestations, FRED data, and sensitivity analysis across multiple scenarios.',
      technologies: 'Python \u2022 Financial Modeling \u2022 Data Analysis',
      icon: '../assets/icons/data-analysis-icon.png',
    },

    {
      title: 'Internship Tracker',
      description: 'Full-stack application that scrapes company career pages in real time, filters for U.S. internship roles, and streams updates to a live dashboard. Features WebSocket push notifications, multi-ATS support (Greenhouse, Lever, Ashby, SmartRecruiters, Recruitee), and a Dockerized deployment.',
      technologies: 'React \u2022 TypeScript \u2022 FastAPI \u2022 PostgreSQL \u2022 Docker',
      icon: '../assets/icons/website-icon.png',
    },

    {
      title: 'AI Options Trading Project',
      description: 'Created an AI-powered system for options trading that uses data acquisition, signal processing, and strategy execution. Used machine learning models with PyTorch to predict optimal options plays. The backend, built with Flask, supports trading logic and data flow, while a React dashboard provides real-time visualization and control.',
      technologies: 'Python \u2022 PyTorch \u2022 Flask \u2022 React',
      icon: '../assets/icons/website-icon.png',
    },

    {
      title: 'AI Poker Project',
      description: 'Built an AI-powered poker coach using reinforcement learning algorithms to create a strong AI poker player from scratch. After playing at least 100 hands, the AI identifies flaws in a player\u2019s style and offers targeted advice to improve their game.',
      technologies: 'Python \u2022 PyTorch \u2022 Flask',
      icon: '../assets/icons/poker-icon.png',
    },

    {
      title: 'Idle Incremental Game',
      description: 'Developed an idle incremental game using Unity, involving resource management, upgrades, and progression mechanics. Players achieve continuous growth with minimal active input, driven by strategic planning and adaptive rewards.',
      technologies: 'Unity \u2022 C#',
      icon: '../assets/icons/idle-game-icon.svg',
    },

    {
      title: 'Data Analysis Research',
      description: 'Conducted data analysis research at Ohio State University on access to healthy food across campus. Surveyed 179 students and uncovered campuswide issues regarding distance to grocery stores and public transportation availability.',
      technologies: 'Python \u2022 R \u2022 Pandas',
      icon: '../assets/icons/data-analysis-icon.png',
    },

    {
      title: 'Personal Website',
      description: 'Designed and built this portfolio website to showcase projects and experience, featuring multiple interactive themes, parallax effects, and animations.',
      technologies: 'React \u2022 CSS \u2022 JavaScript',
      icon: '../assets/icons/website-icon.png',
    },
  ];

  return (
    <div className="projects" data-aos="fade-up">
      <h2>Projects</h2>
      <div className="projects-list">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <img src={project.icon} alt={`${project.title} Icon`} className="project-icon" />
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <span className="technologies">{project.technologies}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
