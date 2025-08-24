
import React from 'react';

const SolutionSection: React.FC = () => {
  return (
    <section id="solution" className="py-20 bg-dark-bg relative">
       <div className="absolute inset-0 bg-accent-primary/5 [mask-image:linear-gradient(to_bottom,transparent,white_20%,white_80%,transparent)]"></div>
      <div className="container mx-auto px-6 text-center max-w-4xl relative z-10">
        <h2 className="text-4xl md:text-5xl font-heading font-bold text-accent-primary mb-4">
          Giới Thiệu Khóa Học "AI Landing Page - Kiến Tạo Tài Sản Số"
        </h2>
        <p className="text-xl md:text-2xl text-light-text">
          Đây không chỉ là một khóa học. Đây là tấm vé thông hành giúp bạn bước vào nền kinh tế số với vị thế của một người kiến tạo, tự chủ và đi trước đón đầu.
        </p>
      </div>
    </section>
  );
};

export default SolutionSection;