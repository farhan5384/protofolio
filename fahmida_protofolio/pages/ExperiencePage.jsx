import React, { useState, useEffect } from 'react';
import { supabase } from '../src/supabase';
import ExperienceLayout from '../components/experience/ExperienceLayout';
import ExperienceCard from '../components/experience/ExperienceCard';
import '../styles/ExperiencePage.css';

const ExperiencePage = () => {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchExperiences();
  }, []);

  const fetchExperiences = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('experience_history')
        .select('*')
        .order('start_date', { ascending: false });

      if (error) throw error;
      setExperiences(data || []);
    } catch (err) {
      console.error('Error fetching experiences:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ExperienceLayout>
      <div className="experience-page">
        <header className="experience-header">
          <h1 className="experience-title">Work Experience</h1>
          <p className="experience-subtitle">
            A track record of professional growth and technical contributions
          </p>
          <div className="header-decoration"></div>
        </header>

        {loading ? (
          <div className="experience-loading">
            <div className="loading-spinner"></div>
            <p>Loading experience history...</p>
          </div>
        ) : experiences.length === 0 ? (
          <div className="experience-empty">
            <p>No experience history records found.</p>
          </div>
        ) : (
          <div className="experience-list">
            {experiences.map((exp, index) => (
              <ExperienceCard key={exp.id} experience={exp} index={index} />
            ))}
          </div>
        )}
      </div>
    </ExperienceLayout>
  );
};

export default ExperiencePage;
