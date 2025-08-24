
import React from 'react';
import SectionWrapper from './SectionWrapper';

const problems = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-accent-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01" /></svg>
    ),
    title: 'Tốn Kém & Phụ Thuộc',
    description: 'Mọi ý tưởng kinh doanh đều bị trì hoãn bởi chi phí và thời gian chờ đợi đội thiết kế bên ngoài.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-accent-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
    ),
    title: 'Loay Hoay Tìm Hướng Đi',
    description: 'Muốn gia tăng thu nhập nhưng lạc giữa một rừng thông tin, không biết kỹ năng nào mới thực sự tạo ra tiền.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-accent-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
    ),
    title: 'Nỗi Sợ Vô Hình',
    description: 'Cảm giác bất an, sợ hãi công việc hiện tại sẽ sớm bị lung lay bởi làn sóng AI.',
  },
];

const ProblemSection: React.FC = () => {
  return (
    <SectionWrapper id="problem" title="Kỷ Nguyên AI Đã Đến. Bạn Đang Ở Đâu Trên Bản Đồ Cơ Hội?">
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {problems.map((problem, index) => (
          <div key={index} className="bg-surface p-8 rounded-lg border border-border text-center transform hover:-translate-y-2 transition-transform duration-300">
            <div className="flex justify-center mb-4">{problem.icon}</div>
            <h3 className="text-2xl font-bold font-heading text-light-text mb-2">{problem.title}</h3>
            <p className="text-subtle-text">{problem.description}</p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default ProblemSection;