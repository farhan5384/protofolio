import React, { useState, useEffect } from 'react';
import { supabase } from '../src/supabase';
import VolunteerLayout from '../components/volunteer/VolunteerLayout';
import VolunteerCard from '../components/volunteer/VolunteerCard';
import '../styles/VolunteerPage.css';

const VolunteerPage = () => {
  const [volunteers, setVolunteers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVolunteers();
  }, []);

  const fetchVolunteers = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('volunteer_history')
        .select('*')
        .order('start_date', { ascending: false });

      if (error) throw error;
      setVolunteers(data || []);
    } catch (err) {
      console.error('Error fetching volunteer history:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <VolunteerLayout>
      <div className="volunteer-page">
        <header className="volunteer-header">
          <h1 className="volunteer-title">Volunteer Experience</h1>
          <p className="volunteer-subtitle">
            Giving back to the community and contributing to meaningful causes
          </p>
          <div className="header-decoration"></div>
        </header>

        {loading ? (
          <div className="volunteer-loading">
            <div className="loading-spinner"></div>
            <p>Loading volunteer history...</p>
          </div>
        ) : volunteers.length === 0 ? (
          <div className="volunteer-empty">
            <p>No volunteer history records found.</p>
          </div>
        ) : (
          <div className="volunteer-list">
            {volunteers.map((vol, index) => (
              <VolunteerCard key={vol.id} volunteer={vol} index={index} />
            ))}
          </div>
        )}
      </div>
    </VolunteerLayout>
  );
};

export default VolunteerPage;
