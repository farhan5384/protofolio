import React, { useState, useEffect } from 'react';
import { supabase } from '../src/supabase';
import SkillsLayout from '../components/skills/SkillsLayout';

const SkillsPage = () => {
  const [languages, setLanguages] = useState([]);
  const [frameworks, setFrameworks] = useState([]);
  const [tools, setTools] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        setLoading(true);
        
        // Fetch all skills in parallel
        const [langRes, frameRes, toolRes] = await Promise.all([
          supabase.from('simple_languages').select('*').order('display_order', { ascending: true }),
          supabase.from('simple_frameworks').select('*').order('display_order', { ascending: true }),
          supabase.from('simple_tools').select('*').order('display_order', { ascending: true })
        ]);

        if (langRes.error) throw langRes.error;
        if (frameRes.error) throw frameRes.error;
        if (toolRes.error) throw toolRes.error;

        setLanguages(langRes.data || []);
        setFrameworks(frameRes.data || []);
        setTools(toolRes.data || []);
      } catch (err) {
        console.error('Error fetching skills:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, []);

  // Helper to get color based on index for variety
  const getProgressColor = (index) => {
    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4'];
    return colors[index % colors.length];
  };

  return (
    <SkillsLayout>
      <div className="skills-header">
        <h1>Skills & Expertise</h1>
        <p>Technical proficiency in programming languages, frameworks, and digital tools.</p>
      </div>

      {loading ? (
        <div className="skills-loading">
          <span className="loader"></span>
          <p>Loading expertise...</p>
        </div>
      ) : (
        <>
          {/* Languages Section */}
          <section className="skills-section">
            <h2>Language Expertise</h2>
            <div className="languages-grid">
              {languages.map((lang, index) => (
                <div className="skill-circle-item" key={lang.id}>
                  <div className="circle-progress-container">
                    <svg className="circle-progress-svg" viewBox="0 0 150 150">
                      <circle className="circle-bg" cx="75" cy="75" r="65" />
                      <circle 
                        className="circle-fg" 
                        cx="75" 
                        cy="75" 
                        r="65" 
                        pathLength="100"
                        style={{ 
                          strokeDasharray: 100, 
                          strokeDashoffset: 100 - lang.proficiency,
                          stroke: getProgressColor(index)
                        }}
                      />
                    </svg>
                    <div className="circle-percentage">
                      <span className="percent-num">{lang.proficiency}</span>
                      <span className="percent-symbol">%</span>
                    </div>
                  </div>
                  <span className="skill-label">{lang.name}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Frameworks Section */}
          <section className="skills-section">
            <h2>Frameworks & Libraries</h2>
            <div className="tags-grid">
              {frameworks.map((framework, index) => (
                <div className={`skill-tag color-${index % 8}`} key={framework.id}>
                  <span className="tag-name">{framework.name}</span>
                  {framework.category && <span className="tag-category">{framework.category}</span>}
                </div>
              ))}
            </div>
          </section>

          {/* Tools Section */}
          <section className="skills-section">
            <h2>Tools & Technologies</h2>
            <div className="tags-grid">
              {tools.map((tool, index) => (
                <div className={`skill-tag color-${(index + 3) % 8}`} key={tool.id}>
                  <span className="tag-name">{tool.name}</span>
                  {tool.tool_type && <span className="tag-category">{tool.tool_type}</span>}
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </SkillsLayout>
  );
};

export default SkillsPage;
