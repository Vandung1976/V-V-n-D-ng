
import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import InstructorSection from './components/InstructorSection';
import ProblemSection from './components/ProblemSection';
import SolutionSection from './components/SolutionSection';
import TransformationSection from './components/TransformationSection';
import CurriculumSection from './components/CurriculumSection';
import SocialProofSection from './components/SocialProofSection';
import OfferSection from './components/OfferSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-dark-bg text-light-text font-sans antialiased overflow-x-hidden">
      <Header />
      <main>
        <HeroSection />
        <InstructorSection />
        <ProblemSection />
        <SolutionSection />
        <TransformationSection />
        <CurriculumSection />
        <SocialProofSection />
        <OfferSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;