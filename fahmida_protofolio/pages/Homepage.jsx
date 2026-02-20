import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Homepage.css';
import { 
  Menu, X, Linkedin, Mail, Download, ChevronRight,
  Facebook, Youtube, Github, Instagram, FileText
} from 'lucide-react';
import { supabase } from '../src/supabase';

const HomePage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [socialLinks, setSocialLinks] = useState([]);
  const [cvLink, setCvLink] = useState('');
  const [loading, setLoading] = useState(true);

  const navItems = ['HOME', 'RESEARCH', 'PROJECTS', 'AWARDS', 'SKILLS', 'UPCYCLING', 'BLOG', 'EDUCATION', 'WORK EXPERIENCE', 'VOLUNTEER'];

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768 && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMenuOpen]);

  // Fetch social links from Supabase
  useEffect(() => {
    const fetchSocialLinks = async () => {
      try {
        const { data, error } = await supabase
          .from('home_social_links')
          .select('*')
          .order('sort_order', { ascending: true });

        if (error) throw error;

        setSocialLinks(data || []);

        // CV link fetch
        const cvData = data.find(link => link.platform.toLowerCase() === 'cv');
        if (cvData && cvData.url) setCvLink(cvData.url);

      } catch (err) {
        console.error('Error fetching social links:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchSocialLinks();
  }, []);

  // Helper for navigation paths
  const getNavLinkPath = (item) => {
    const pages = {
      'HOME': '/',
      'RESEARCH': '/research',
      'PROJECTS': '/projects',
      'AWARDS': '/awards',
      'BLOG': '/blog',
      'EDUCATION': '/education',
      'WORK EXPERIENCE': '/experience',
      'VOLUNTEER': '/volunteer',
      'SKILLS': '/skills',
      'UPCYCLING': '/upcycling'
    };
    return pages[item] || null;
  };

  // Icon mapper
  const getIcon = (platform) => {
    switch(platform.toLowerCase()) {
      case 'facebook': return <Facebook size={20} />;
      case 'linkedin': return <Linkedin size={20} />;
      case 'youtube': return <Youtube size={20} />;
      case 'github': return <Github size={20} />;
      case 'instagram': return <Instagram size={20} />;
      case 'cv': return <FileText size={20} />;
      default: return <Mail size={20} />;
    }
  };

  return (
    <div className="homepage">
      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="nav-logo">
            <span className="logo-text">Fahmida</span>
          </div>

          {/* Desktop Navigation */}
          <div className="nav-links">
            {navItems.map(item => {
              const path = getNavLinkPath(item);
              return path ? (
                <Link key={item} to={path} className="nav-link">
                  {item}
                </Link>
              ) : (
                <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="nav-link">
                  {item}
                </a>
              );
            })}
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className={`menu-toggle ${isMenuOpen ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)} 
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

          {/* Mobile Menu Overlay */}
          {isMenuOpen && (
            <div className="mobile-menu-overlay" onClick={() => setIsMenuOpen(false)}></div>
          )}

          {/* Mobile Navigation */}
          <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}>
            {navItems.map(item => {
              const path = getNavLinkPath(item);
              return path ? (
                <Link key={item} to={path} className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
                  {item} <ChevronRight size={16} />
                </Link>
              ) : (
                <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
                  {item} <ChevronRight size={16} />
                </a>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="badge-dot"></span>
                Strategic Finance Professional
            </div>
            <h1 className="hero-title">
              <span className="gradient-text">Fahmida</span><br />
              Finance & Accounting Specialist
            </h1>
            <p className="hero-subtitle">
              Transforming financial data into strategic insights.
              Expert in Financial Analysis, Audit, and Business Strategy.
            </p>

            {/* Buttons */}
            <div className="hero-buttons">
              <a href="#projects" className="btn-primary">
                View My Work <ChevronRight size={18} />
              </a>
              {cvLink && (
                <a href={cvLink} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                  <Download size={18} /> Download CV
                </a>
              )}
            </div>
          </div>

          <div className="hero-image">
            <div className="image-container">
              <div className="profile-image">
                <div className="image-placeholder"><span>F</span></div>
              </div>
              <div className="image-decoration">
                <div className="decoration-circle circle-1"></div>
                <div className="decoration-circle circle-2"></div>
                <div className="decoration-circle circle-3"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">
            <span className="logo-text">Fahmida</span>
            <span className="logo-subtitle">ACCA Portfolio</span>
          </div>
          <p className="footer-text">
            Strategic Finance Professional | ACCA Candidate<br />
            Transforming numbers into strategic business insights
          </p>
          <div className="footer-social">
            {!loading && socialLinks
              .filter(link => link.platform.toLowerCase() !== 'cv')
              .map(link => (
                <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer" className="social-link" title={link.platform}>
                  {getIcon(link.platform)}
                  <span>{link.platform}</span>
                </a>
              ))
            }
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Fahmida. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
