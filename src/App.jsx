// src/App.jsx
import './App.css';
import ProjectsPage from './projects/ProjectsPage';
import ProjectPage from './projects/ProjectPage';
import HomePage from './home/HomePage';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <header className="sticky">
        <span className="logo">
          <img src="/assets/logo-3.svg" alt="logo" width="49" height="99" />
        </span>

        <NavLink
          to="/"
          className={({ isActive }) =>
            'button rounded' + (isActive ? ' active' : '')
          }
          end
        >
          <span className="icon-home"></span>
          Home
        </NavLink>

        <NavLink
          to="/projects"
          className={({ isActive }) =>
            'button rounded' + (isActive ? ' active' : '')
          }
        >
          Projects
        </NavLink>
      </header>

      <div className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:id" element={<ProjectPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;