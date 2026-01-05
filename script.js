document.addEventListener('DOMContentLoaded', function() {
  const projects = [
    {
      id: 1,
      title: "Healthcare Information System",
      category: "Web Development",
      description: "A web-based system designed to help senior citizens manage medical records, appointments, and medications with an accessible interface.",
      image: "images/project.jpg",
      technologies: ["HTML", "CSS", "JavaScript", "PHP", "XAMPP"]
    },
    {
      id: 2,
      title: "Sucrosity",
      category: "Web Development",
      description: "Sucrosity is a web-based cake ordering system that allows customers to customize cakes based on flavor, size, design, and special requests, while enabling real-time order tracking and efficient order management for both customers and vendors.",
      image: "images/pro3.png",
      technologies: ["HTML", "CSS", "JavaScript", "MYSQL", "LARAVEL","TAILWIND"]
    },
    {
      id: 3,
      title: "Bato-Batopik",
      category: "Web Application",
      description: "Bato-Batopik is a simple interactive web application inspired by the traditional game Rock–Paper–Scissors. Developed during my first year as my very first project, it allows users to play against the computer while demonstrating basic game logic, user interaction, and responsive design fundamentals.",
      image: "images/proj3.png",
      technologies: ["HTML", "CSS", "JavaScript"]
    },
    {
      id: 4,
      title: "NestHome",
      category: "Web Development",
      description: "NestHome is a web-based real estate platform that allows users to browse available houses and condominiums, view property details, and reserve or purchase homes online, providing a streamlined and user-friendly property searching experience.",
      image: "images/proj2.png",
      technologies: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL", "XAMPP"]
    },
    {
      id: 5,
      title: "Lutong Bahay Menu",
      category: "Website",
      description: "A web-based cooking menu application that showcases traditional Filipino lutong bahay dishes, allowing users to browse recipes, view ingredients, and explore step-by-step cooking instructions through a clean and responsive interface.",
      image: "images/acti.jpg",
      technologies: ["HTML5", "CSS3", "JavaScript"]
    }
  ];


  const projectsContainer = document.getElementById('projectsContainer');
  const projectModal = document.getElementById('projectModal');
  const closeModal = document.querySelector('.close-modal');

  
  const EMAILJS_SERVICE_ID = 'service_c1gwnwk';
  const EMAILJS_TEMPLATE_ID = 'template_nvhm7ak';
  const EMAILJS_PUBLIC_KEY = 'IqCzjz0kSVqYPGT3m';
  
  if (typeof emailjs !== 'undefined' && !emailjs.init) {
    emailjs.init(EMAILJS_PUBLIC_KEY);
  }

  
  const progressBar = document.getElementById('progressBar');
  
  window.addEventListener('scroll', function() {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    
    if (progressBar) {
      progressBar.style.width = scrolled + '%';
    }
  });
  
  
  const backToTopButton = document.getElementById('backToTop');
  
  if (backToTopButton) {
    window.addEventListener('scroll', function() {
      if (window.pageYOffset > 300) {
        backToTopButton.classList.add('show');
      } else {
        backToTopButton.classList.remove('show');
      }
    });
    
    backToTopButton.addEventListener('click', function() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
  
 
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  
  if (menuToggle) {
    menuToggle.addEventListener('click', function() {
      navLinks.classList.toggle('active');
      this.classList.toggle('active');
      
      if (navLinks.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    });
    
    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }
  
  document.addEventListener('click', function(event) {
    if (!event.target.closest('.nav') && navLinks.classList.contains('active')) {
      navLinks.classList.remove('active');
      if (menuToggle) {
        menuToggle.classList.remove('active');
      }
      document.body.style.overflow = '';
    }
  });
  
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      if (href === '#') return;
      
      e.preventDefault();
      const target = document.querySelector(href);
      
      if (target) {
        if (navLinks && navLinks.classList.contains('active')) {
          navLinks.classList.remove('active');
          if (menuToggle) {
            menuToggle.classList.remove('active');
          }
          document.body.style.overflow = '';
        }
        
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
  
  const skillProgress = document.querySelectorAll('.skill-progress');
  
  function animateSkillBars() {
    skillProgress.forEach(progress => {
      const width = progress.style.width;
      progress.style.width = '0%';
      
      setTimeout(() => {
        progress.style.width = width;
      }, 200);
    });
  }
  
  const skillsSection = document.getElementById('skills');
  
  if (skillsSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateSkillBars();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    
    observer.observe(skillsSection);
  }
  
  const fadeInSections = document.querySelectorAll('.fade-in-section');
  
  function checkFadeInSections() {
    fadeInSections.forEach(section => {
      const sectionTop = section.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      
      if (sectionTop < windowHeight * 0.85) {
        section.classList.add('is-visible');
      }
    });
  }
  
  checkFadeInSections();
  window.addEventListener('scroll', checkFadeInSections);
  
  const contactForm = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');
  const submitBtn = document.getElementById('submitBtn');
  
  if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
      e.preventDefault();
      
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      submitBtn.disabled = true;
      
      formMessage.className = 'form-message';
      formMessage.style.display = 'none';
      
      const formData = {
        from_name: document.getElementById('name').value,
        from_email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value,
        to_name: 'Peter',
        reply_to: document.getElementById('email').value
      };
      
      try {
        const response = await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          formData
        );
        
        formMessage.innerHTML = `
          <i class="fas fa-check-circle"></i>
          Message sent successfully! I'll get back to you soon.
        `;
        formMessage.classList.add('success');
        formMessage.style.display = 'block';
        
        contactForm.reset();
        
        formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
      } catch (error) {
        console.error('Email sending failed:', error);
        
        formMessage.innerHTML = `
          <i class="fas fa-exclamation-circle"></i>
          Failed to send message. Please email me directly at 
          <a href="mailto:peterandrewcarcha@gmail.com" style="color: #ef4444;">
            peterandrewcarcha@gmail.com
          </a>
        `;
        formMessage.classList.add('error');
        formMessage.style.display = 'block';
        
        formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
      } finally {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        setTimeout(() => {
          formMessage.style.display = 'none';
        }, 10000);
      }
    });
  }
  
  const currentYearSpan = document.getElementById('current-year');
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }
  
  const heroTitle = document.querySelector('.hero-title');
  
  if (heroTitle && window.innerWidth > 768) {
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    
    let i = 0;
    const speed = 50;
    
    function typeWriter() {
      if (i < text.length) {
        heroTitle.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, speed);
      }
    }
    
    setTimeout(typeWriter, 500);
  }

 
  function renderProjects() {
    projectsContainer.innerHTML = '';
    
    projects.forEach(project => {
      const projectCard = createProjectCard(project);
      projectsContainer.appendChild(projectCard);
    });
  }

  function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.id = project.id;
    
    card.innerHTML = `
      <div class="card-image">
        <img src="${project.image}" alt="${project.title}" loading="lazy">
        <div class="card-overlay">
          <button class="project-link view-project" data-id="${project.id}" aria-label="View ${project.title} details">
            <i class="fas fa-expand"></i>
          </button>
        </div>
      </div>
      <div class="card-body">
        <span class="project-category">${project.category}</span>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="tech-tags">
          ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
        </div>
      </div>
    `;
    
    return card;
  }

  function openProjectModal(projectId) {
    const project = projects.find(p => p.id === parseInt(projectId));
    
    if (project) {
      document.getElementById('modalImage').src = project.image;
      document.getElementById('modalImage').alt = project.title;
      document.getElementById('modalCategory').textContent = project.category;
      document.getElementById('modalTitle').textContent = project.title;
      document.getElementById('modalDescription').textContent = project.description;
      
      const modalTech = document.getElementById('modalTech');
      modalTech.innerHTML = project.technologies.map(tech => 
        `<span class="tech-tag">${tech}</span>`
      ).join('');
      
      projectModal.style.display = 'block';
      document.body.style.overflow = 'hidden';
    }
  }

  function closeProjectModal() {
    projectModal.style.display = 'none';
    document.body.style.overflow = '';
  }

  document.addEventListener('click', function(e) {
    if (e.target.closest('.view-project')) {
      const projectId = e.target.closest('.view-project').dataset.id;
      openProjectModal(projectId);
    }
  });

  if (closeModal) {
    closeModal.addEventListener('click', closeProjectModal);
  }

  window.addEventListener('click', function(e) {
    if (e.target === projectModal) {
      closeProjectModal();
    }
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && projectModal.style.display === 'block') {
      closeProjectModal();
    }
  });

  renderProjects();
});