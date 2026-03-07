import React from 'react';
import './AboutMe.css';
import { motion } from 'framer-motion';

const skills = [
  { name: 'Python', proficiency: 92 },
  { name: 'JavaScript / TypeScript', proficiency: 88 },
  { name: 'SQL / PostgreSQL', proficiency: 85 },
  { name: 'React / Next.js', proficiency: 85 },
  { name: 'C# / Unity', proficiency: 85 },
  { name: 'Java', proficiency: 80 },
  { name: 'C++', proficiency: 75 },
  { name: 'R', proficiency: 72 },
  { name: 'Docker', proficiency: 70 },
];

function AboutMe() {
  return (
    <motion.div className="about-me" data-aos="fade-up" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2 }}>
      <h2>About Me</h2>
      <p>Hi, I'm Karthik Kallam — a senior at The Ohio State University studying Computer Science & Engineering and Statistics. I'm passionate about building software that solves real problems, from full-stack web apps and quantitative finance tools to AI-driven systems. My background spans software engineering internships, algorithmic trading, data analysis research, and game development.</p>

      <h3>Skills</h3>
      <div className="skills-section" data-aos="fade-left">
        {skills.map((skill, index) => (
          <div key={index} className="skill">
            <span className="skill-name">{skill.name}</span>
            <div className="proficiency-bar-container">
              <div
                className="proficiency-bar"
                style={{ width: `${skill.proficiency}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      <h3>Timeline</h3>
      <div className="timeline" data-aos="fade-right">
        <p><strong>2026 (Expected)</strong> - B.S. Computer Science & Engineering + Statistics, The Ohio State University</p>
        <p><strong>Apr 2025</strong> - Competed in IMC Prosperity 3 Global Trading Challenge — built algorithmic trading strategies in Python with Bayesian optimization</p>
        <p><strong>May 2024 — Aug 2024</strong> - Software Engineer Intern, Technology Consultants Incorporated</p>
        <p><strong>2023 — Present</strong> - Game Developer, Unity Projects</p>
        <p><strong>2021 — Present</strong> - Lead Tutor, Coding Summer Camp</p>
      </div>

      <h3>Interests</h3>
      <p>Outside of coding, I'm an avid gamer and chess player. I enjoy creating games in Unity, competing in algorithmic trading challenges, and mentoring others in programming. I have a strong interest in quantitative finance, statistical modeling, and building data-driven tools that help people make better decisions.</p>
    </motion.div>
  );
}

export default AboutMe;
