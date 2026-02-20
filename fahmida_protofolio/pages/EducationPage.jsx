import React, { useState, useEffect } from 'react';
import { supabase } from '../src/supabase';
import EducationLayout from '../components/education/EducationLayout';
import EducationCard from '../components/education/EducationCard';

const EducationPage = () => {
  const [education, setEducation] = useState([]);
  const [loading, setLoading] = useState(true);

  // Sorting priority for degree levels
  const degreePriority = {
    'School': 1,
    'College': 2,
    'University': 3,
    'MS': 4,
    'PhD': 5,
    'Postdoc': 6
  };

  useEffect(() => {
    const fetchEducation = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('education_history')
          .select('*')
          .order('start_year', { ascending: true });

        if (error) throw error;

        // Custom sort to ensure degree_level order if years are same
        const sortedData = (data || []).sort((a, b) => {
          const priorityA = degreePriority[a.degree_level] || 0;
          const priorityB = degreePriority[b.degree_level] || 0;
          
          if (priorityA !== priorityB) {
            return priorityA - priorityB;
          }
          return a.start_year - b.start_year;
        });

        setEducation(sortedData);
      } catch (err) {
        console.error('Error fetching education:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchEducation();
  }, []);

  return (
    <EducationLayout>
      <div className="education-header">
        <h1>Education</h1>
        <p>A journey of continuous learning and academic excellence</p>
      </div>

      {loading ? (
        <div className="education-loading">
          <span className="loader"></span>
          <p>Loading educational history...</p>
        </div>
      ) : (
        <div className="education-list">
          {education.map((item, index) => (
            <EducationCard key={item.id} record={item} index={index} />
          ))}
          {education.length === 0 && (
            <p className="no-data">No educational history found.</p>
          )}
        </div>
      )}
    </EducationLayout>
  );
};

export default EducationPage;
