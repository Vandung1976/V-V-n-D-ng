
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#problem', label: 'Nỗi Đau' },
    { href: '#results', label: 'Kết Quả' },
    { href: '#curriculum', label: 'Lộ Trình' },
    { href: '#offer', label: 'Ưu Đãi' },
    { href: '#faq', label: 'FAQ' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-dark-bg/80 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#hero" className="text-xl font-heading font-bold text-accent-primary">
          AI Landing Page
        </a>
        <nav className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-base text-light-text hover:text-accent-primary transition-colors duration-300">
              {link.label}
            </a>
          ))}
        </nav>
        <a href="#offer" className="hidden md:block bg-accent-primary text-white font-bold py-2 px-4 rounded-md hover:bg-opacity-80 transition-all duration-300">
          Đăng Ký Ngay
        </a>
      </div>
    </header>
  );
};

export default Header;