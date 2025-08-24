
import React from 'react';

interface SectionWrapperProps {
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({ id, title, children, className = '' }) => {
  return (
    <section id={id} className={`py-20 md:py-28 ${className}`}>
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-center mb-4 text-light-text">
          {title}
        </h2>
        <div className="w-24 h-1 bg-accent-primary mx-auto mb-12"></div>
        {children}
      </div>
    </section>
  );
};

export default SectionWrapper;