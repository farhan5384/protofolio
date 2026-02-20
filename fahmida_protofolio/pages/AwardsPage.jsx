// pages/AwardsPage.jsx
import React, { useState } from 'react';
import AwardsLayout from '../components/awards/AwardsLayout';
import AwardTopicFilter from '../components/awards/AwardTopicFilter';
import AwardYearFilter from '../components/awards/AwardYearFilter';
import AwardsList from '../components/awards/AwardsList';
import '../styles/AwardsPage.css';

const AwardsPage = () => {
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [selectedYear, setSelectedYear] = useState(null);

  return (
    <AwardsLayout>
      <div className="awards-container">
        {/* Main Content */}
        <main className="awards-main">
          {/* Topic Filter Section */}
          <section className="section topic-filter-section">
            <AwardTopicFilter 
              selectedTopic={selectedTopic} 
              onTopicSelect={setSelectedTopic} 
            />
          </section>

          {/* Year Filter */}
          <section className="section year-filter-section">
            <AwardYearFilter 
              selectedYear={selectedYear}
              onYearChange={setSelectedYear}
            />
          </section>

          {/* Awards Display */}
          <section className="section awards-list-section">
            <AwardsList 
              selectedTopic={selectedTopic}
              selectedYear={selectedYear}
            />
          </section>
        </main>
      </div>
    </AwardsLayout>
  );
};

export default AwardsPage;
