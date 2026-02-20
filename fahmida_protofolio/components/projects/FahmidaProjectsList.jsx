import React, { useState, useEffect } from 'react';
import { supabase } from '../../src/supabase';
import FahmidaProjectCard from './FahmidaProjectCard';

const FahmidaProjectsList = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      
      const { data, error } = await supabase
        .from('fahmida_projects')
        .select('*')
        .order('year', { ascending: false });

      if (error) throw error;
      setProjects(data || []);
    } catch (error) {
      console.error('Error fetching projects:', error);
      setProjects([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="fahmida-projects-list">
        <div className="projects-loading">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="project-skeleton">
              <div className="skeleton-thumbnail"></div>
              <div className="skeleton-content">
                <div className="skeleton-title"></div>
                <div className="skeleton-text"></div>
                <div className="skeleton-text short"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (projects.length === 0) {
    return (
      <div className="fahmida-projects-list">
        <div className="no-projects">
          <span className="no-projects-icon">📁</span>
          <h3>No projects found</h3>
          <p>Projects will appear here once added</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fahmida-projects-list">
      {projects.map((project, index) => (
        <FahmidaProjectCard 
          key={project.id} 
          project={project} 
          index={index}
        />
      ))}
    </div>
  );
};

export default FahmidaProjectsList;
