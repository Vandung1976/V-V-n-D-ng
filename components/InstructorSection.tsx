import React from 'react';
import SectionWrapper from './SectionWrapper';

const InstructorSection: React.FC = () => {
  return (
    <SectionWrapper id="instructor" title="Người Dẫn Lối Của Bạn">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-12 bg-surface p-8 rounded-lg border border-border">
        <div className="flex-shrink-0">
          <div
            className="w-48 h-48 md:w-60 md:h-60 rounded-full border-4 border-accent-primary shadow-lg flex items-center justify-center text-center p-4"
          >
            <span className="text-light-text text-xl font-heading font-semibold">
              Chuyên gia <br /> Võ Văn Dũng
            </span>
          </div>
        </div>
        <div>
          <h3 className="text-2xl font-bold font-heading text-accent-primary mb-2">Võ Văn Dũng</h3>
          <p className="text-lg text-subtle-text mb-4">
            Với sứ mệnh democratize hóa công nghệ AI, Võ Văn Dũng đã có nhiều năm kinh nghiệm trong việc xây dựng các sản phẩm số và chiến lược marketing tự động. Anh tin rằng bất kỳ ai có khát khao đều có thể làm chủ AI để kiến tạo tương lai tài chính của riêng mình.
          </p>
           <p className="text-lg text-light-text">
            "Tôi ở đây không chỉ để dạy bạn công cụ. Tôi ở đây để trao cho bạn một tư duy mới, một bộ kỹ năng 'bất tử' trong kỷ nguyên số."
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default InstructorSection;