import React from 'react';
import CountdownTimer from './CountdownTimer';
import CTAButton from './CTAButton';

const HeroSection: React.FC = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative bg-dark-bg overflow-hidden">
      {/* AI Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1677756119517-756a188d2d94?q=80&w=1974&auto=format&fit=crop" 
          alt="AI Robot background" 
          className="w-full h-full object-cover blur-sm"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-white opacity-70 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
      </div>
      
      <div className="container mx-auto px-6 text-center relative z-10">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-extrabold text-light-text mb-4 leading-tight">
          Biến Vài Giờ Học AI Thành <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-primary to-accent-secondary">Nguồn Thu Nhập Bền Vững</span>
        </h1>
        <div className="my-8">
          <span className="inline-block bg-gradient-to-r from-accent-primary to-accent-secondary text-white text-xl md:text-2xl font-bold py-3 px-8 rounded-full animate-pulse shadow-lg">
            Tiết Kiệm 70% | Từ 10 Triệu Chỉ Còn 3 Triệu - DUY NHẤT HÔM NAY
          </span>
        </div>
        <p className="max-w-3xl mx-auto text-xl md:text-2xl text-subtle-text mb-10">
          Chuyên gia Võ Văn Dũng sẽ trao cho bạn kỹ năng "vua" của kỷ nguyên số: Tự tay tạo landing page chuyên nghiệp để bán bất cứ thứ gì hoặc tạo ra dịch vụ hái ra tiền.
        </p>
        <div className="flex flex-col items-center space-y-4">
          <CTAButton href="#offer" text="GIỮ SUẤT ƯU ĐÃI NGAY" />
          <div className="text-center">
            <p className="text-subtle-text text-base mb-2">Thời gian ưu đãi còn lại:</p>
            <CountdownTimer />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;