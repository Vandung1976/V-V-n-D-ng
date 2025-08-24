
import React, { useState } from 'react';
import SectionWrapper from './SectionWrapper';

const faqs = [
  {
    question: 'Mình không biết gì về code hay thiết kế có học được không?',
    answer: 'Hoàn toàn được! Khóa học được thiết kế cho người bắt đầu. Bạn không cần biết code, chỉ cần có tư duy logic và làm theo hướng dẫn là có thể tạo ra landing page chuyên nghiệp.'
  },
  {
    question: 'Học xong có làm được ngay không?',
    answer: 'Chắc chắn! Lộ trình học tập trung vào thực hành. Ngay sau khi hoàn thành, bạn sẽ sở hữu ít nhất một landing page do chính tay mình làm và đủ tự tin để nhận các dự án thực tế.'
  },
  {
    question: 'Mình bận rộn, không có nhiều thời gian thì sao?',
    answer: 'Khóa học được chia thành các video ngắn, tinh gọn. Bạn có thể học mọi lúc, mọi nơi và sở hữu tài khoản trọn đời, không áp lực về thời gian.'
  },
  {
    question: 'Thị trường này có cạnh tranh không?',
    answer: 'Nhu cầu về landing page chất lượng luôn cao, trong khi số người có thể kết hợp AI để tạo ra sản phẩm nhanh và hiệu quả còn rất ít. Đây chính là cơ hội vàng để bạn đi trước đón đầu.'
  }
];

const FaqItem: React.FC<{ faq: { question: string; answer: string }; isOpen: boolean; onClick: () => void }> = ({ faq, isOpen, onClick }) => {
  return (
    <div className="border-b border-border">
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center py-5 text-left"
      >
        <span className="text-xl font-medium text-light-text">{faq.question}</span>
        <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-45' : 'rotate-0'}`}>
          <svg className="w-6 h-6 text-accent-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
        </span>
      </button>
      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-screen' : 'max-h-0'}`}>
        <p className="pb-5 pr-4 text-lg text-subtle-text">
          {faq.answer}
        </p>
      </div>
    </div>
  );
};


const FaqSection: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const handleClick = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <SectionWrapper id="faq" title="Giải Đáp Thắc Mắc Thường Gặp">
            <div className="max-w-3xl mx-auto">
                {faqs.map((faq, index) => (
                    <FaqItem 
                        key={index}
                        faq={faq}
                        isOpen={openIndex === index}
                        onClick={() => handleClick(index)}
                    />
                ))}
            </div>
        </SectionWrapper>
    );
};

export default FaqSection;