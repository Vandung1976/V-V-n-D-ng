
import React from 'react';
import SectionWrapper from './SectionWrapper';
import CTAButton from './CTAButton';

const CheckIcon = () => (
  <svg className="w-6 h-6 text-accent-primary mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
);

const OfferSection: React.FC = () => {
  return (
    <SectionWrapper id="offer" title="Một Khoản Đầu Tư - Vô Vàn Cơ Hội">
      <div className="max-w-3xl mx-auto bg-surface p-8 md:p-12 rounded-xl border-2 border-accent-primary shadow-2xl shadow-accent-primary/20">
        <div className="text-center mb-8">
          <p className="text-subtle-text text-lg line-through">Giá trị thực: 10.000.000 VNĐ</p>
          <p className="text-5xl md:text-6xl font-heading font-extrabold text-accent-primary my-2">
            3.000.000 VNĐ
          </p>
          <p className="text-light-text text-lg">Mức đầu tư đặc biệt duy nhất hôm nay</p>
        </div>

        <div className="space-y-4 mb-10">
          <div className="flex items-start">
            <CheckIcon />
            <p><span className="font-bold text-light-text">Toàn bộ 5 Module</span> học trọn đời.</p>
          </div>
          <div className="flex items-start">
            <CheckIcon />
            <p><span className="font-bold text-light-text">Bonus #1:</span> Bộ Prompt AI độc quyền trị giá 2.000.000đ.</p>
          </div>
          <div className="flex items-start">
            <CheckIcon />
            <p><span className="font-bold text-light-text">Bonus #2:</span> Tham gia cộng đồng hỗ trợ trọn đời.</p>
          </div>
        </div>
        
        <div className="text-center mb-6">
          <p className="text-xl font-bold text-light-text">Tổng giá trị bạn nhận được: <span className="text-accent-primary">> 12.000.000 VNĐ</span></p>
        </div>

        <div className="text-center">
            <CTAButton href="#" text="ĐẦU TƯ CHO TƯƠNG LAI NGAY" className="w-full md:w-auto" />
            <p className="text-sm text-subtle-text mt-3">Click để chuyển tới trang đăng ký an toàn.</p>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default OfferSection;