// pages/ResearchPage.jsx
import React, { useState } from 'react';
import ResearchLayout from '../components/research/ResearchLayout';
import TopicFilter from '../components/research/TopicFilter';
import StatusFilter from '../components/research/StatusFilter';
import ProjectsList from '../components/research/ProjectsList';
import '../styles/ResearchPage.css';

const ResearchPage = () => {
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState('all');

  return (
    <ResearchLayout>
      <div className="research-container">
        {/* Main Content */}
        <main className="research-main">
          {/* Topics Section */}
          <section className="section topics-section">
            <TopicFilter 
              selectedTopic={selectedTopic} 
              onTopicSelect={setSelectedTopic} 
            />
          </section>

          {/* Status Filter */}
          <section className="section status-section">
            <StatusFilter 
              selectedStatus={selectedStatus}
              onStatusChange={setSelectedStatus}
            />
          </section>

          {/* Projects Display */}
          <section className="section projects-section">
            <ProjectsList 
              selectedTopic={selectedTopic}
              selectedStatus={selectedStatus}
            />
          </section>
        </main>
      </div>
    </ResearchLayout>
  );
};

export default ResearchPage;
