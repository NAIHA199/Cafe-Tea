/*
  script.js
  JavaScript chính cho trang web Trà Phúc.
  Bao gồm các chức năng:
  1. Bật/Tắt Menu Di Động
  2. Hiệu ứng Cuộn (Intersection Observer)
  3. Cuộn Mượt & Tự động đóng menu
*/

// Chỉ chạy mã sau khi toàn bộ tài liệu HTML đã được tải
document.addEventListener('DOMContentLoaded', () => {

  // === Chức năng 1: Bật/Tắt Menu Di Động ===
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const mobileMenu = document.querySelector('.mobile-menu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  } else {
    console.warn("Không tìm thấy nút menu di động hoặc menu.");
  }

  // === Chức năng 2: Hiệu ứng Cuộn (Scroll Animation) ===
  const initScrollObserver = () => {
    // Tạo một 'observer' để theo dõi các phần tử
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        // Nếu phần tử đi vào khung nhìn (isIntersecting)
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          // Tùy chọn: Dừng quan sát phần tử này để tiết kiệm tài nguyên
          observer.unobserve(entry.target);
        }
      });
    }, { 
      threshold: 0.1 // Kích hoạt khi 10% phần tử hiển thị
    });

    // Lấy tất cả các phần tử có lớp '.scroll-animation' và bắt đầu quan sát chúng
    document.querySelectorAll('.scroll-animation').forEach(el => {
      observer.observe(el);
    });
  };

  // === Chức năng 3: Cuộn Mượt (Smooth Scroll) & Đóng Menu ===
  const initSmoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault(); // Ngăn hành vi nhảy trang mặc định
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
          // Thực hiện cuộn mượt
          targetElement.scrollIntoView({
            behavior: 'smooth'
          });
        }
        
        // Tự động đóng menu di động (nếu nó đang mở) sau khi nhấp
        if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
          mobileMenu.classList.add('hidden');
        }
      });
    });
  };
  
  // Khởi chạy các chức năng
  initScrollObserver();
  initSmoothScroll();

});