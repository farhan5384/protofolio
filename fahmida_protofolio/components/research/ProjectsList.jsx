import React, { useState, useEffect } from 'react';
import { supabase } from '../../src/supabase';
import ProjectCard from './ProjectCard';

const ProjectsList = ({ selectedTopic, selectedStatus }) => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, [selectedTopic, selectedStatus]);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      
      // Base query - get all projects
      let query = supabase
        .from('projects')
        .select('*')
        .order('year', { ascending: false });

      // Filter by status
      if (selectedStatus && selectedStatus !== 'all') {
        query = query.eq('status', selectedStatus);
      }

      const { data: projectsData, error: projectsError } = await query;

      if (projectsError) throw projectsError;

      let filteredProjects = projectsData || [];

      // If a topic is selected, filter by topic
      if (selectedTopic) {
        // Get project IDs that have this topic
        const { data: topicProjects, error: topicError } = await supabase
          .from('project_topics')
          .select(`
            project_id,
            topics:topic_id (slug)
          `)
          .eq('topics.slug', selectedTopic);

        if (topicError) throw topicError;

        const projectIdsWithTopic = new Set(
          topicProjects
            ?.filter(pt => pt.topics?.slug === selectedTopic)
            .map(pt => pt.project_id) || []
        );

        filteredProjects = filteredProjects.filter(project => 
          projectIdsWithTopic.has(project.id)
        );
      }

      setProjects(filteredProjects);
    } catch (error) {
      console.error('Error fetching projects:', error);
      setProjects([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="projects-list">
        <div className="projects-loading">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="project-skeleton">
              <div className="skeleton-thumbnail"></div>
              <div className="skeleton-content">
                <div className="skeleton-title"></div>
                <div className="skeleton-text"></div>
                <div className="skeleton-links"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (projects.length === 0) {
    return (
      <div className="projects-list">
        <div className="no-projects">
          <span className="no-projects-icon">📚</span>
          <h3>No projects found</h3>
          <p>Try selecting a different topic or status filter</p>
        </div>
      </div>
    );
  }

  return (
    <div className="projects-list">
      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard 
            key={project.id} 
            project={project} 
            index={index}
          />
        ))}
      </div>
    </div>
  );
};

export default ProjectsList;
