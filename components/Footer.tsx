import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-bg border-t border-border py-6">
      <div className="container mx-auto px-6 text-center text-subtle-text text-sm">
        <p>&copy; {new Date().getFullYear()} AI Landing Page Course by Võ Văn Dũng. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;