// pages/ProjectsPage.jsx
import React from 'react';
import ProjectsLayout from '../components/projects/ProjectsLayout';
import FahmidaProjectsList from '../components/projects/FahmidaProjectsList';
import '../styles/ProjectsPage.css';

const ProjectsPage = () => {
  return (
    <ProjectsLayout>
      <div className="projects-container">
        {/* Main Content */}
        <main className="projects-main">
          {/* Page Header */}
          <section className="section projects-header">
            <h1 className="page-title">Projects</h1>
            <p className="page-subtitle">A collection of my technical projects and implementations</p>
          </section>

          {/* Projects Display */}
          <section className="section projects-list-section">
            <FahmidaProjectsList />
          </section>
        </main>
      </div>
    </ProjectsLayout>
  );
};

export default ProjectsPage;
