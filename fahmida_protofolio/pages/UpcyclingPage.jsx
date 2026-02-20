import React, { useState, useEffect } from 'react';
import { supabase } from '../src/supabase';
import UpcyclingLayout from '../components/upcycling/UpcyclingLayout';
import { Instagram, Sparkles, ExternalLink } from 'lucide-react';

const UpcyclingPage = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('upcycling_projects')
          .select('*')
          .order('display_order', { ascending: true });

        if (error) throw error;
        setProjects(data || []);
      } catch (err) {
        console.error('Error fetching upcycling projects:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return (
    <UpcyclingLayout>
      <div className="upcycling-header">
        <h1>Upcycling Projects</h1>
        <p>Turning discarded materials into functional art. A commitment to sustainability and creative innovation.</p>
        <div className="instagram-promo">
            <span>Find more art projects on</span>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="insta-icon">
                <Instagram size={32} />
            </a>
        </div>
      </div>

      {loading ? (
        <div style={{textAlign: 'center', padding: '100px'}}>
            <div className="loader"></div>
            <p>Gathering recycled inspiration...</p>
        </div>
      ) : (
        <div className="upcycling-grid">
          {projects.map((project, index) => (
            <article className="upcycling-card" key={project.id} style={{animationDelay: `${index * 0.1}s`}}>
              <div className="upcycling-image-wrapper">
                <img 
                    src={project.image_url} 
                    alt={project.title} 
                    className="upcycling-image" 
                    loading="lazy"
                />
              </div>
              <div className="upcycling-info">
                <h2 className="upcycling-title">
                    {project.title}
                    <Sparkles size={18} style={{color: '#888'}} />
                </h2>
                <p className="upcycling-description">{project.description}</p>
                {project.instagram_link && (
                    <a 
                        href={project.instagram_link} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="insta-link-btn"
                    >
                        View Process <ExternalLink size={14} />
                    </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </UpcyclingLayout>
  );
};

export default UpcyclingPage;
