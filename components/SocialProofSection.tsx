import React from 'react';
import SectionWrapper from './SectionWrapper';

const testimonials = [
  {
    quote: "Khóa học thực sự thay đổi tư duy của mình. Trước đây mình phụ thuộc hoàn toàn vào coder, giờ thì ý tưởng nào cũng tự triển khai được. Cảm ơn thầy Dũng rất nhiều!",
    name: 'Nguyễn An',
    title: 'Freelancer',
    avatar: 'https://picsum.photos/seed/an/100/100'
  },
  {
    quote: "Nội dung cực kỳ thực chiến. Học xong module 3 là mình đã tự tin tạo landing page cho shop mỹ phẩm của mình. Doanh số tăng 30% tháng vừa rồi!",
    name: 'Trần Bích Hạnh',
    title: 'Chủ Shop Online',
    avatar: 'https://picsum.photos/seed/hanh/100/100'
  },
  {
    quote: "Giá trị nhận được vượt xa học phí. Không chỉ là kỹ năng, mà còn là cộng đồng hỗ trợ tuyệt vời. Đã kiếm được dự án đầu tiên 7 triệu chỉ sau 2 tuần học.",
    name: 'Lê Minh Khang',
    title: 'MMO-er',
    avatar: 'https://picsum.photos/seed/khang/100/100'
  },
];

const SocialProofSection: React.FC = () => {
  return (
    <SectionWrapper id="social-proof" title="Học Viên Nói Gì Về Khóa Học?">
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="bg-surface p-6 rounded-lg border border-border flex flex-col">
            <p className="text-lg text-subtle-text italic mb-6 flex-grow">"{testimonial.quote}"</p>
            <div className="flex items-center mt-auto">
              <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full mr-4" />
              <div>
                <p className="font-bold text-light-text">{testimonial.name}</p>
                <p className="text-sm text-accent-primary">{testimonial.title}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default SocialProofSection;