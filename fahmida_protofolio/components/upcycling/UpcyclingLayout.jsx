import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronRight } from 'lucide-react';
import '../../styles/UpcyclingPage.css';

const UpcyclingLayout = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = ['HOME', 'RESEARCH', 'PROJECTS', 'AWARDS', 'SKILLS', 'UPCYCLING', 'BLOG', 'EDUCATION', 'WORK EXPERIENCE', 'VOLUNTEER'];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getNavLink = (item) => {
    if (item === 'RESEARCH') return '/research';
    if (item === 'AWARDS') return '/awards';
    if (item === 'PROJECTS') return '/projects';
    if (item === 'BLOG') return '/blog';
    if (item === 'EDUCATION') return '/education';
    if (item === 'WORK EXPERIENCE') return '/experience';
    if (item === 'VOLUNTEER') return '/volunteer';
    if (item === 'SKILLS') return '/skills';
    if (item === 'UPCYCLING') return '/upcycling';
    if (item === 'HOME') return '/';
    return `/#${item.toLowerCase().replace(' ', '-')}`;
  };

  return (
    <div className="upcycling-page-layout">
      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <Link to="/" className="nav-logo">
            <span className="logo-text">Faria</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="nav-links">
            {navItems.map(item => (
              ['RESEARCH', 'AWARDS', 'PROJECTS', 'BLOG', 'EDUCATION', 'WORK EXPERIENCE', 'VOLUNTEER', 'SKILLS', 'UPCYCLING', 'HOME'].includes(item) ? (
                <Link key={item} to={getNavLink(item)} className="nav-link">
                  {item}
                </Link>
              ) : (
                <a key={item} href={getNavLink(item)} className="nav-link">
                  {item}
                </a>
              )
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

          {/* Mobile Menu */}
          <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}>
             <div className="mobile-menu-header">
                <span className="logo-text">Faria</span>
                <X size={28} onClick={() => setIsMenuOpen(false)} />
             </div>
             <div className="mobile-nav-items">
                {navItems.map(item => (
                    <Link key={item} to={getNavLink(item)} className="mobile-nav-link" onClick={() => setIsMenuOpen(false)}>
                        {item} <ChevronRight size={16} />
                    </Link>
                ))}
             </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="upcycling-main-content">
        {children}
      </main>

      {/* Footer */}
      <footer className="upcycling-footer" style={{textAlign: 'center', padding: '40px 0', borderTop: '1px solid #eee', marginTop: '60px', color: '#888'}}>
        <p>© {new Date().getFullYear()} Faria. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default UpcyclingLayout;
