// pages/BlogPage.jsx
import React from 'react';
import BlogLayout from '../components/blog/BlogLayout';
import BlogList from '../components/blog/BlogList';
import '../styles/BlogPage.css';

const BlogPage = () => {
  return (
    <BlogLayout>
      <div className="blog-container">
        <main className="blog-main">
          <section className="section blog-section">
            <BlogList />
          </section>
        </main>
      </div>
    </BlogLayout>
  );
};

export default BlogPage;
