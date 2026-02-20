import React, { useState, useEffect } from 'react';
import { supabase } from '../../src/supabase';
import AwardCard from './AwardCard';

const AwardsList = ({ selectedTopic, selectedYear }) => {
  const [awards, setAwards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAwards();
  }, [selectedTopic, selectedYear]);

  const fetchAwards = async () => {
    try {
      setLoading(true);
      
      // Base query - get all awards with topic info
      let query = supabase
        .from('awards')
        .select(`
          *,
          award_topics:topic_id (id, name, slug)
        `)
        .order('year', { ascending: false });

      // Filter by year
      if (selectedYear) {
        query = query.eq('year', selectedYear);
      }

      const { data, error } = await query;

      if (error) throw error;

      let filteredAwards = data || [];

      // Filter by topic if selected
      if (selectedTopic) {
        filteredAwards = filteredAwards.filter(award => 
          award.award_topics?.slug === selectedTopic
        );
      }

      setAwards(filteredAwards);
    } catch (error) {
      console.error('Error fetching awards:', error);
      setAwards([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="awards-list">
        <div className="awards-loading">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="award-skeleton">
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

  if (awards.length === 0) {
    return (
      <div className="awards-list">
        <div className="no-awards">
          <span className="no-awards-icon">🏆</span>
          <h3>No awards found</h3>
          <p>Try selecting a different category or year filter</p>
        </div>
      </div>
    );
  }

  return (
    <div className="awards-list">
      <div className="awards-grid">
        {awards.map((award, index) => (
          <AwardCard 
            key={award.id} 
            award={award} 
            index={index}
          />
        ))}
      </div>
    </div>
  );
};

export default AwardsList;
