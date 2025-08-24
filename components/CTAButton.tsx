
import React from 'react';

interface CTAButtonProps {
  text: string;
  href: string;
  className?: string;
}

const CTAButton: React.FC<CTAButtonProps> = ({ text, href, className = '' }) => {
  return (
    <a
      href={href}
      className={`inline-block bg-gradient-to-r from-accent-primary to-accent-secondary text-white font-heading font-bold text-lg py-4 px-10 rounded-lg shadow-lg shadow-accent-primary/30 transform hover:scale-105 hover:shadow-xl transition-all duration-300 ease-in-out ${className}`}
    >
      {text}
    </a>
  );
};

export default CTAButton;