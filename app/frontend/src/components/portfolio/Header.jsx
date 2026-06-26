import React, { useState, useEffect } from 'react';
import { Menu, X, Shield, Github, Linkedin } from 'lucide-react';
import { profileData } from '../../data/mock';
import { smoothScrollTo } from '../../utils/animations';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Tentang', href: '#about' },
    { label: 'Pendidikan', href: '#education' },
    { label: 'Skills', href: '#skills' },
    { label: 'Proyek', href: '#projects' },
    { label: 'Certificates', href: '#certificates' },
    { label: 'Kontak', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-[#F7F9F9]/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}
      style={{ animation: 'slideDown 0.8s ease-out' }}
    >
      <nav className="w-full px-6 lg:pl-32 lg:pr-32 xl:pl-48 xl:pr-48 flex items-center justify-between relative">
        {/* Left: Brand */}
        <div
          className="flex items-center gap-2 group cursor-pointer flex-shrink-0"
          onClick={() => smoothScrollTo('hero')}
        >
          <div className="p-2 bg-teal-600 rounded-lg group-hover:bg-teal-700 transition-colors">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold text-gray-900 tracking-tight group-hover:text-teal-600 transition-colors">
            {profileData.name}
          </span>
        </div>

        {/* Center: Desktop Nav Links — truly centered on full header */}
        <ul className="hidden md:flex items-center gap-6 absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm font-medium text-gray-600 hover:text-teal-600 transition-all duration-300 relative group pb-1 block"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-teal-600 transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Social Icons — mirrored from brand position */}
        <div className="hidden md:flex items-center gap-2 flex-shrink-0 border-l border-gray-200 pl-4">
          <a
            href={profileData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 bg-gray-50 rounded-lg text-gray-600 hover:bg-gray-900 hover:text-white transition-all duration-300 flex items-center justify-center"
            title="GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href={profileData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 bg-gray-50 rounded-lg text-gray-600 hover:bg-blue-600 hover:text-white transition-all duration-300 flex items-center justify-center"
            title="LinkedIn"
          >
            <Linkedin className="w-5 h-5" />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 text-gray-600"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-xl py-6 px-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-lg font-medium text-gray-700 hover:text-teal-600 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;
