
import React from 'react';
import SectionWrapper from './SectionWrapper';

const modules = [
  { title: 'Module 1: Tư Duy Nền Tảng', description: 'Hiểu đúng về vai trò của Landing Page và sức mạnh của AI trong việc kiến tạo nội dung.' },
  { title: 'Module 2: Luyện AI Thành Thạo', description: 'Làm chủ các câu lệnh (prompt) để biến AI thành trợ lý sáng tạo nội dung và hình ảnh không giới hạn.' },
  { title: 'Module 3: Thực Chiến Xây Dựng', description: 'Từng bước tạo ra một Landing Page hoàn chỉnh từ A-Z với sự hỗ trợ của AI.' },
  { title: 'Module 4: Tối Ưu & Đo Lường', description: 'Phân tích các chỉ số, tối ưu hóa tỷ lệ chuyển đổi để Landing Page hoạt động hiệu quả nhất.' },
  { title: 'Module 5: Kiếm Tiền & Tự Chủ', description: 'Chiến lược tìm kiếm khách hàng đầu tiên và cách đóng gói dịch vụ để bán với giá cao.' },
];

const CurriculumSection: React.FC = () => {
  return (
    <SectionWrapper id="curriculum" title="Lộ Trình Học Tinh Gọn Dành Cho Người Bận Rộn">
      <div className="max-w-3xl mx-auto relative">
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-border"></div>
        {modules.map((module, index) => (
          <div key={index} className="mb-8 flex justify-between items-center w-full">
            <div className={`order-1 w-5/12 ${index % 2 === 0 ? 'md:order-1' : 'md:order-3'}`}></div>
            <div className="z-10 flex items-center order-1 bg-gradient-to-br from-accent-primary to-accent-secondary shadow-xl w-12 h-12 rounded-full justify-center">
              <span className="text-white font-bold text-lg">{index + 1}</span>
            </div>
            <div className={`order-1 bg-surface p-6 rounded-lg shadow-md w-full md:w-5/12 border border-border ${index % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}>
              <h3 className="font-bold text-light-text text-xl mb-1">{module.title}</h3>
              <p className="text-base text-subtle-text">{module.description}</p>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default CurriculumSection;