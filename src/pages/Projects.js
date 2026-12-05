import React from 'react';
import './Projects.css';

const projects = [
  {
    title: 'LLM Reasoning for Quant Finance',
    description: 'Fine-tuned Qwen3 to use tools on finance and statistics tasks, raising exact solutions from 80 to 190 out of 512 on a held-out benchmark.',
    links: [{ label: 'GitHub', href: 'https://github.com/karthikkallam/llm-reasoning' }],
  },
  {
    title: 'IMC Prosperity 3',
    description: 'Built and tuned Python market-making strategies. Placed 228th overall and 40th in manual trading.',
    links: [
      { label: 'GitHub · Main repo', href: 'https://github.com/karthikkallam/imc-trading-prosperity-karthikkallam' },
      { label: 'GitHub · algo', href: 'https://github.com/karthikkallam/algo' },
    ],
  },
  {
    title: 'New Grad 2027',
    description: 'A job and application tracker for new grads, with an automatically refreshed feed and a keyboard-driven queue.',
    links: [
      { label: 'GitHub', href: 'https://github.com/karthikkallam/newgrad-2027' },
      { label: 'Live demo', href: 'https://karthikkallam.github.io/newgrad-2027/' },
    ],
  },
  {
    title: 'Coinbase Q3 Earnings Model',
    description: 'Forecasted Coinbase’s Q3 2025 revenue with base, bull, and bear scenarios.',
    links: [{ label: 'GitHub', href: 'https://github.com/karthikkallam/Coinbase-q3-2025-financial-model' }],
  },
  {
    title: 'AI Options Trading Project',
    description: 'Built an options trading prototype with a PyTorch forecasting model, a Flask API, and a React dashboard.',
    technologies: 'Python • PyTorch • Flask • React',
  },
  {
    title: 'AI Poker Project',
    description: 'Built a poker simulator with an opponent trained using reinforcement learning.',
    technologies: 'Python • PyTorch • Flask',
  },
  {
    title: 'Idle Incremental Game',
    description: 'Built an idle game in Unity with resource management, upgrades, and progression.',
    technologies: 'Unity • C#',
  },
  {
    title: 'Data Analysis Research',
    description: 'Surveyed 179 Ohio State students to study access to grocery stores and public transit around campus.',
    technologies: 'Python • R • Pandas',
  },
  {
    title: 'Personal Website',
    description: 'Built this React portfolio with interactive themes and animations.',
    technologies: 'React • CSS • JavaScript',
  },
];

function Projects() {
  return (
    <main className="projects">
      <h2>Projects</h2>
      <div className="projects-list">
        {projects.map(({ title, description, technologies, links }) => (
          <article className="project-card" key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
            {technologies && <span className="technologies">{technologies}</span>}
            {links && (
              <div className="project-links">
                {links.map(({ label, href }) => (
                  <a key={href} href={href} aria-label={`${label} for ${title}`}>{label}</a>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </main>
  );
}

export default Projects;
