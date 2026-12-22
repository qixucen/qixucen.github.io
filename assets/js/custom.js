// 添加平滑滚动效果
document.addEventListener('DOMContentLoaded', function() {
  // 获取所有导航链接
  const navLinks = document.querySelectorAll('.masthead__menu-item a:not(#theme-toggle)');
  
  // 添加点击事件监听器
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      // 只对锚点链接进行处理
      if (this.getAttribute('href').startsWith('#')) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.getElementById(targetId.slice(1));
        
        if (targetElement) {
          // 平滑滚动到目标元素
          window.scrollTo({
            top: targetElement.offsetTop - 100, // 减去导航栏高度
            behavior: 'smooth'
          });
        }
      }
    });
  });
  
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = themeToggle.querySelector('i');

  function updateThemeControl() {
    const dark = root.classList.contains('dark-theme');
    themeIcon.classList.toggle('fa-moon', !dark);
    themeIcon.classList.toggle('fa-sun', dark);
    themeToggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }

  updateThemeControl();
  themeToggle.addEventListener('click', function(event) {
    event.preventDefault();
    const dark = root.classList.toggle('dark-theme');
    updateThemeControl();
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch (error) {
      // Keep the current page usable even when preferences cannot be saved.
    }
  });

  // 添加滚动动画
  const animateElements = document.querySelectorAll('h1, h2, h3, p, ul, .profile_box');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-on-scroll');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1
  });
  
  // 观察所有需要动画的元素
  animateElements.forEach(el => {
    observer.observe(el);
  });
});