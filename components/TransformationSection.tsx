
import React from 'react';
import SectionWrapper from './SectionWrapper';

const results = [
  {
    icon: "🚀",
    title: 'Tạo Thu Nhập Ngay Lập Tức',
    description: 'Tự tin nhận các dự án thiết kế landing page với mức phí 5-10 triệu/dự án.',
  },
  {
    icon: "💼",
    title: 'Tự Chủ Kinh Doanh',
    description: 'Tự tay tạo ra những "cỗ máy bán hàng" 24/7 cho sản phẩm của chính bạn với chi phí gần như bằng 0.',
  },
  {
    icon: "🧠",
    title: 'Làm Chủ Tương Lai',
    description: 'Nắm vững bộ kỹ năng AI mà 95% người ngoài kia còn đang mơ hồ.',
  },
];

const TransformationSection: React.FC = () => {
  return (
    <SectionWrapper id="results" title="Kết Quả Bạn Cầm Chắc Trong Tay">
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {results.map((result, index) => (
          <div key={index} className="bg-white/5 p-8 rounded-lg border-2 border-accent-primary/30 text-center shadow-lg shadow-accent-primary/10">
            <div className="text-5xl mb-4">{result.icon}</div>
            <h3 className="text-2xl font-bold font-heading text-accent-primary mb-2">{result.title}</h3>
            <p className="text-lg text-subtle-text">{result.description}</p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default TransformationSection;