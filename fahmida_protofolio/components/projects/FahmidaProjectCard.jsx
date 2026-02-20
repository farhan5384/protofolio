import React, { useState, useEffect } from 'react';
import { 
  Github, ExternalLink, FileText, Download, Play, X, 
  Link as LinkIcon, Tag, Presentation
} from 'lucide-react';
import { supabase } from '../../src/supabase';

const FahmidaProjectCard = ({ project, index }) => {
  const [sources, setSources] = useState([]);
  const [descriptionOpen, setDescriptionOpen] = useState(false);

  useEffect(() => {
    fetchSources();
  }, [project.id]);

  const fetchSources = async () => {
    try {
      const { data, error } = await supabase
        .from('fahmida_project_sources')
        .select('*')
        .eq('project_id', project.id)
        .order('id', { ascending: true });

      if (error) throw error;
      setSources(data || []);
    } catch (error) {
      console.error('Error fetching sources:', error);
    }
  };

  // Check if URL is a YouTube URL
  const isYouTubeUrl = (url) => {
    if (!url) return false;
    const regExp = /^.*(youtu.be\/|youtube.com\/)/;
    return regExp.test(url);
  };

  // Convert YouTube URL to embed URL
  const getYouTubeEmbedUrl = (url) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|live\/)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length >= 11 
      ? `https://www.youtube.com/embed/${match[2].substring(0, 11)}`
      : url;
  };

  // Get source icon based on type
  const getSourceIcon = (type) => {
    switch (type) {
      case 'github': return <Github size={14} />;
      case 'live_demo': return <ExternalLink size={14} />;
      case 'documentation': return <FileText size={14} />;
      case 'download': return <Download size={14} />;
      case 'video': return <Play size={14} />;
      default: return <LinkIcon size={14} />;
    }
  };

  // Parse keywords from comma-separated string
  const parseKeywords = (keywordsString) => {
    if (!keywordsString) return [];
    return keywordsString.split(',').map(k => k.trim()).filter(k => k);
  };

  const keywords = parseKeywords(project.keywords);

  return (
    <>
      <article 
        className="fahmida-project-card"
        style={{ animationDelay: `${index * 0.1}s` }}
      >
        {/* Left: Thumbnail */}
        <div className="project-thumbnail-section">
          {project.thumbnail_url ? (
            isYouTubeUrl(project.thumbnail_url) ? (
              // Embedded YouTube Player
              <div className="youtube-embed-wrapper">
                <iframe
                  src={`${getYouTubeEmbedUrl(project.thumbnail_url)}?rel=0&modestbranding=1`}
                  title={project.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            ) : (
              // Static Image
              <img 
                src={project.thumbnail_url} 
                alt={project.title}
                loading="lazy"
              />
            )
          ) : (
            <div className="thumbnail-placeholder">
              <FileText size={48} />
            </div>
          )}
        </div>

        {/* Right: Content */}
        <div className="project-content-section">
          {/* Title */}
          <h2 className="project-title">{project.title}</h2>

          {/* Description - truncated with popup */}
          {project.description && (
            <div className="project-description-wrapper">
              <p className="project-description-preview">
                {project.description}
              </p>
              <button 
                className="read-more-btn"
                onClick={() => setDescriptionOpen(true)}
              >
                Read More
              </button>
            </div>
          )}

          {/* Keywords */}
          {keywords.length > 0 && (
            <div className="project-info-row">
              <span className="info-label">
                <Tag size={14} /> Keywords
              </span>
              <span className="info-value keywords-value">
                : {keywords.join(', ')}
              </span>
            </div>
          )}

          {/* Sources */}
          {sources.length > 0 && (
            <div className="project-info-row">
              <span className="info-label">
                <Github size={14} /> Source
              </span>
              <span className="info-value sources-value">
                : {sources.map((source, idx) => (
                  <a 
                    key={source.id || idx}
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`source-link source-${source.type}`}
                  >
                    {getSourceIcon(source.type)}
                    <span>{source.label || source.type}</span>
                  </a>
                ))}
              </span>
            </div>
          )}

          {/* Presented In */}
          {project.presented_in && (
            <div className="project-info-row">
              <span className="info-label">
                <Presentation size={14} /> Presented in
              </span>
              <span className="info-value">
                : {project.presented_in_url ? (
                  <a 
                    href={project.presented_in_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="presented-in-link"
                  >
                    {project.presented_in}
                  </a>
                ) : (
                  <span>{project.presented_in}</span>
                )}
                {project.year && <span className="project-year"> ({project.year})</span>}
              </span>
            </div>
          )}
        </div>
      </article>

      {/* Description Modal - like Abstract popup */}
      {descriptionOpen && (
        <div className="description-modal-overlay" onClick={() => setDescriptionOpen(false)}>
          <div className="description-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setDescriptionOpen(false)}>
              <X size={24} />
            </button>
            
            <div className="modal-header">
              <h3>{project.title}</h3>
              {keywords.length > 0 && (
                <p className="modal-keywords">
                  <Tag size={16} />
                  <strong>Keywords:</strong> {keywords.join(', ')}
                </p>
              )}
            </div>

            <div className="modal-content">
              <p className="modal-description">{project.description}</p>
            </div>

            {project.presented_in && (
              <div className="modal-footer">
                <span className="modal-presented">
                  <Presentation size={14} />
                  <strong>Presented in:</strong>{' '}
                  {project.presented_in_url ? (
                    <a href={project.presented_in_url} target="_blank" rel="noopener noreferrer">
                      {project.presented_in}
                    </a>
                  ) : (
                    project.presented_in
                  )}
                  {project.year && ` (${project.year})`}
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default FahmidaProjectCard;
