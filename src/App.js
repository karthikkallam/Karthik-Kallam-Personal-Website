import React, { Suspense, lazy, useState, useLayoutEffect } from 'react';
import { Route, Routes } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './components/Navbar';
import './index.css';
import './ChessTheme.css';

const Home = lazy(() => import('./pages/Home'));
const AboutMe = lazy(() => import('./pages/AboutMe'));
const Projects = lazy(() => import('./pages/Projects'));
const Contact = lazy(() => import('./pages/Contact'));
const CurrentlyMaking = lazy(() => import('./pages/CurrentlyMaking'));

const themes = [
  { id: 'dark-mode', label: 'Dark Mode' },
  { id: 'chess-theme', label: 'Chess Theme' },
  { id: 'futuristic-theme', label: 'Neon Gaming Theme' },
];

function getSavedTheme() {
  try {
    const savedTheme = window.localStorage.getItem('portfolio-theme');
    return themes.find(({ id }) => id === savedTheme)?.id ?? 'dark-mode';
  } catch {
    return 'dark-mode';
  }
}

function App() {
  const [theme, setTheme] = useState(getSavedTheme);

  useLayoutEffect(() => {
    document.body.classList.remove(...themes.map(({ id }) => id));
    document.body.classList.add(theme);
    try {
      window.localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Theme switching still works when storage is unavailable.
    }
  }, [theme]);

  return (
    <div className="App">
      <Navbar theme={theme} />
      <ErrorBoundary>
        <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            <Route path="/" element={<Home theme={theme} />} /> {}
            <Route path="/about" element={<AboutMe />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact theme={theme} />} />
            <Route path="/currently-making" element={<CurrentlyMaking />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
      <div className="theme-selector" role="group" aria-label="Color theme">
        {themes.map(({ id, label }) => (
          <button key={id} type="button" aria-pressed={theme === id} onClick={() => setTheme(id)}>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
