import React, { useState, useEffect, useRef } from 'react';
import { 
  FaGithub, FaLinkedin, FaInstagram, FaMapMarkerAlt, 
  FaEnvelope, FaPhoneAlt, FaDownload, FaArrowUp, FaCheckCircle,
  FaReact, FaNodeJs, FaPython, FaDatabase, FaDocker, FaPaperPlane, FaBriefcase, FaHtml5, FaCss3Alt, FaJava,
  FaHome, FaUserGraduate, FaCogs, FaBrain, FaProjectDiagram,
  FaBars, FaTimes
} from 'react-icons/fa';
import { SiJavascript, SiTypescript, SiTensorflow, SiTailwindcss, SiOpencv, SiExpress, SiMysql, SiSequelize, SiPostman, SiLinux, SiC } from 'react-icons/si';
import emailjs from '@emailjs/browser';

// --- DATA ---
const navItems = [
  { id: 'home', icon: <FaHome />, label: 'Home' },
  { id: 'experience', icon: <FaCogs />, label: 'Experience' },
  { id: 'education', icon: <FaUserGraduate />, label: 'Education' },
  { id: 'skills', icon: <FaBrain />, label: 'Skills' },
  { id: 'projects', icon: <FaProjectDiagram />, label: 'Projects' },
  { id: 'contact', icon: <FaEnvelope />, label: 'Contact' },
];

const leftPanelContent: Record<string, { subtitle: string, title: string }> = {
  home: { subtitle: "👋 Hello", title: "I'm Sameera M\nAI & ML Engineer" },
  experience: { subtitle: "Experience", title: "My Work\nHistory" },
  education: { subtitle: "Education", title: "Academic\nJourney" },
  skills: { subtitle: "Skills", title: "What I bring\nto the table" },
  projects: { subtitle: "Projects", title: "My Creative\nWorks" },
  contact: { subtitle: "Contact Me", title: "Let's Start A\nNew Project" },
};

const expData = [
  { company: 'Beau Roi', role: 'Full Stack Developer Intern', period: 'Feb 2026 – Present' },
  { company: 'Bluestock Fintech Pvt Ltd', role: 'Software Development Intern', period: 'Jun 2025 – Jul 2025' },
  { company: 'V Dart Pvt Ltd', role: 'Full Stack Development Intern', period: 'Dec 2024 – May 2025' },
  { company: 'V Dart Pvt Ltd', role: 'Data Analytics Intern', period: 'Jun 2024 – Jul 2024' }
];

const eduData = [
  { 
    school: 'SRMIST Trichy', 
    period: '2023 - 2027', 
    degree: 'B.Tech Artificial Intelligence & Machine Learning', 
    cgpa: '8.30 / 10', 
    details: [
      'Research: Nagarvaani - Tamil AI Communication Ecosystem (Tamil Chatbot, Voicebot)',
      'Research: NLP-based Complaint Management & Whisper ASR Integration',
      'Publication: Sign Language to Text Conversion (ICTMIM International Conference 2026)',
      'Certifications: Java Programming (97%), MySQL (82.5%), Networking (93%)'
    ] 
  }
];

const skillsData = [
  { name: 'Python', pct: 90, category: 'Languages', icon: <FaPython /> },
  { name: 'Java', pct: 85, category: 'Languages', icon: <FaJava /> },
  { name: 'JavaScript', pct: 85, category: 'Languages', icon: <SiJavascript /> },
  { name: 'TypeScript', pct: 80, category: 'Languages', icon: <SiTypescript /> },
  { name: 'C', pct: 75, category: 'Languages', icon: <SiC /> },
  
  { name: 'React.js', pct: 85, category: 'Frontend', icon: <FaReact /> },
  { name: 'HTML5', pct: 90, category: 'Frontend', icon: <FaHtml5 /> },
  { name: 'CSS3', pct: 85, category: 'Frontend', icon: <FaCss3Alt /> },
  { name: 'Tailwind CSS', pct: 85, category: 'Frontend', icon: <SiTailwindcss /> },
  
  { name: 'Node.js', pct: 80, category: 'Backend', icon: <FaNodeJs /> },
  { name: 'Express.js', pct: 80, category: 'Backend', icon: <SiExpress /> },
  
  { name: 'TensorFlow', pct: 85, category: 'AI & ML', icon: <SiTensorflow /> },
  { name: 'OpenCV', pct: 85, category: 'AI & ML', icon: <SiOpencv /> },
  { name: 'NLP', pct: 80, category: 'AI & ML', icon: <FaCheckCircle /> },
  
  { name: 'MySQL', pct: 85, category: 'Databases', icon: <SiMysql /> },
  { name: 'Sequelize', pct: 80, category: 'Databases', icon: <SiSequelize /> },
  { name: 'SQL', pct: 85, category: 'Databases', icon: <FaDatabase /> },
  
  { name: 'Git & GitHub', pct: 90, category: 'Tools', icon: <FaGithub /> },
  { name: 'Docker', pct: 75, category: 'Tools', icon: <FaDocker /> },
  { name: 'Postman', pct: 85, category: 'Tools', icon: <SiPostman /> },
  { name: 'Linux', pct: 80, category: 'Tools', icon: <SiLinux /> },
];

const projectData = [
  { 
    id: 1, 
    title: 'GestureBoard AI', 
    desc: 'Real-Time Air Writing System featuring touchless air writing, hand gesture tracking, OCR text conversion, and image export.', 
    img: '/gesture.png', 
    tags: ['Python', 'OpenCV', 'MediaPipe', 'Tesseract OCR'], 
    link: 'https://github.com/sameera0602/gesture_ai' 
  },
  { 
    id: 2, 
    title: 'Sign Language to Text Conversion', 
    desc: 'Real-time sign language recognition using CNN-based gesture classification with 92% accuracy and low-latency CPU inference.', 
    img: '/sign.png', 
    tags: ['Python', 'TensorFlow', 'OpenCV', 'MediaPipe'], 
    link: 'https://github.com/sameera0602/signlan_text' 
  },
  { 
    id: 3, 
    title: 'Car Reselling Management System', 
    desc: 'Car buying and selling platform with user authentication, car booking workflow, payment flow, and role-based access.', 
    img: '/car.png', 
    tags: ['React.js', 'Node.js', 'Express.js', 'MySQL'], 
    link: 'https://github.com/sameera0602/DBMS_Project' 
  }
];

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [activeCategory, setActiveCategory] = useState('All');
  const [showMoreProjects, setShowMoreProjects] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  
  const formRef = useRef<HTMLFormElement>(null);
  
  const isDesktop = window.innerWidth > 1024;
  
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);
  
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = isDesktop ? document.documentElement.scrollTop || document.body.scrollTop : window.scrollY;
      setShowScrollTop(scrollY > 320);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isDesktop]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, { threshold: 0.3 });

    const sections = document.querySelectorAll('section');
    sections.forEach(sec => observer.observe(sec));

    return () => {
      sections.forEach(sec => observer.unobserve(sec));
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    
    // EmailJS implementation (placeholders)
    emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formRef.current!, 'YOUR_PUBLIC_KEY')
      .then((result) => {
          console.log(result.text);
          alert('Message sent successfully!');
          setIsSending(false);
          formRef.current?.reset();
      }, (error) => {
          console.log(error.text);
          // Simulate success for demo purposes if keys aren't set
          setTimeout(() => {
            alert('Message sent successfully! (Simulated)');
            setIsSending(false);
            formRef.current?.reset();
          }, 1500);
      });
  };

  const categories = ['All', ...Array.from(new Set(skillsData.map(s => s.category)))];
  const filteredSkills = activeCategory === 'All' ? skillsData : skillsData.filter(s => s.category === activeCategory);
  
  const displayedProjects = showMoreProjects ? projectData : projectData.slice(0, 4);

  return (
    <div className="app-container">
      {/* MOBILE HEADER */}
      <header className="mobile-header">
        <div className="mobile-header-brand" onClick={scrollToTop}>
          <span className="brand-name">Sameera M</span>
          <span className="brand-dot"></span>
        </div>
        <button 
          className="mobile-menu-toggle" 
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Navigation"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </header>

      {/* MOBILE NAV DRAWER */}
      <div className={`mobile-nav-drawer ${menuOpen ? 'open' : ''}`}>
        <div className="mobile-nav-links">
          {navItems.map(item => (
            <button 
              key={item.id}
              className={`mobile-nav-btn ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => {
                scrollToSection(item.id);
                setMenuOpen(false);
              }}
            >
              <span className="mobile-nav-icon">{item.icon}</span>
              <span className="mobile-nav-label">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* MOBILE MENU OVERLAY */}
      {menuOpen && (
        <div className="mobile-menu-overlay" onClick={() => setMenuOpen(false)} />
      )}

      {/* LEFT PANEL */}
      <div className="left-panel">
        <div className="left-panel-content" key={activeSection}>
          <h2>{leftPanelContent[activeSection]?.subtitle || leftPanelContent['home'].subtitle}</h2>
          <h1 style={{ whiteSpace: 'pre-line' }}>
            {leftPanelContent[activeSection]?.title || leftPanelContent['home'].title}
          </h1>
        </div>
      </div>

      {/* FLOATING NAV */}
      <div className="floating-nav">
        {navItems.map(item => (
          <button 
            key={item.id}
            className={`nav-btn ${activeSection === item.id ? 'active' : ''}`}
            onClick={() => scrollToSection(item.id)}
            aria-label={item.label}
          >
            {item.icon}
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </div>

      {/* SCROLL TO TOP */}
      <button 
        className={`scroll-top-btn ${showScrollTop ? 'visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll to top"
      >
        <FaArrowUp />
      </button>

      {/* RIGHT PANEL */}
      <div className="right-panel">
        
        {/* HOME */}
        <section id="home">
          <div className="hero-content">
            <div className="hero-image-wrapper">
              <div className="blooming-squircle">
                <img src="/photo.jpeg" alt="Sameera M Profile" />
              </div>
            </div>
            <div className="hero-text">
              <h1>Sameera M | Full Stack Developer & AI/ML Engineer</h1>
              <p>I am a B.Tech AIML student at SRMIST Trichy passionate about Full Stack Development, Artificial Intelligence, Machine Learning, and Database Systems. I enjoy building scalable web applications and intelligent AI-powered solutions that solve real-world problems.</p>
              
              <div className="contact-list">
                <div className="contact-item"><FaMapMarkerAlt className="contact-icon" /> Tiruchirappalli, Tamil Nadu, India</div>
                <div className="contact-item"><FaEnvelope className="contact-icon" /> sasaum06@gmail.com</div>
                <div className="contact-item"><FaPhoneAlt className="contact-icon" /> +91-8838189737</div>
              </div>

              <div className="social-links">
                <a href="https://linkedin.com/in/sameera-m" target="_blank" rel="noreferrer" className="social-btn linkedin" aria-label="LinkedIn"><FaLinkedin /></a>
                <a href="#" className="social-btn naukri" aria-label="Naukri"><FaBriefcase /></a>
                <a href="https://github.com/sameera0602" target="_blank" rel="noreferrer" className="social-btn github" aria-label="GitHub"><FaGithub /></a>
                <a href="#" className="social-btn instagram" aria-label="Instagram"><FaInstagram /></a>
              </div>

              <a href="#" className="btn-primary">
                <FaDownload style={{ marginRight: '8px' }} /> Download My CV
              </a>
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience">
          <h2 className="section-title">Experience</h2>
          <div className="edu-list">
            {expData.map((exp, idx) => (
              <div className="edu-card" key={idx}>
                <div className="edu-header">
                  <h3>{exp.company}</h3>
                  <span className="edu-period">{exp.period}</span>
                </div>
                <div className="edu-body">
                  <div className="edu-degree" style={{ marginBottom: 0 }}>{exp.role}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education">
          <h2 className="section-title">My Education & Research</h2>
          <div className="edu-list">
            {eduData.map((edu, idx) => (
              <div className="edu-card" key={idx}>
                <div className="edu-header">
                  <h3>{edu.school}</h3>
                  <span className="edu-period">{edu.period}</span>
                </div>
                <div className="edu-body">
                  <div className="edu-degree">{edu.degree}</div>
                  <div className="edu-cgpa">CGPA: {edu.cgpa}</div>
                  <ul className="edu-bullets">
                    {edu.details.map((detail, i) => (
                      <li key={i}>{detail}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills">
          <h2 className="section-title">Professional Skills</h2>
          
          <div className="skills-filters">
            {categories.map(cat => (
              <button 
                key={cat} 
                className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="skills-grid">
            {filteredSkills.map((skill, idx) => (
              <div className="skill-bubble" key={idx}>
                <div className="skill-icon">{skill.icon}</div>
                <div className="skill-name">{skill.name}</div>
                <div className="skill-pct">{skill.pct}%</div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects">
          <h2 className="section-title">Featured Projects</h2>
          
          <div className="projects-grid">
            {displayedProjects.map(proj => (
              <div className="project-card" key={proj.id}>
                <img src={proj.img} alt={proj.title} className="project-img" />
                <div className="project-content">
                  <h3>{proj.title}</h3>
                  <p className="project-desc">{proj.desc}</p>
                  <div className="project-tags">
                    {proj.tags.map(tag => (
                      <span className="tag" key={tag}>{tag}</span>
                    ))}
                  </div>
                  <a href={proj.link} target="_blank" rel="noreferrer" className="project-link">
                    <FaGithub /> View on GitHub
                  </a>
                </div>
              </div>
            ))}
          </div>
          
          {projectData.length > 4 && (
            <button 
              className="toggle-projects-btn"
              onClick={() => setShowMoreProjects(!showMoreProjects)}
            >
              {showMoreProjects ? 'Show Less' : 'More Projects'}
            </button>
          )}
        </section>

        {/* CONTACT */}
        <section id="contact">
          <h2 className="section-title">Get In Touch</h2>
          
          <div className="contact-grid">
            <div className="contact-info">
              <h3>Connect With me</h3>
              <p>Feel free to reach out for collaborations, project inquiries, or just to say hi! I am always open to discussing new projects and creative ideas.</p>
              
              <div className="contact-list" style={{ marginTop: '2rem' }}>
                <div className="contact-item"><FaEnvelope className="contact-icon" /> sasaum06@gmail.com</div>
                <div className="contact-item"><FaPhoneAlt className="contact-icon" /> +91 8838189737</div>
              </div>
            </div>

            <form ref={formRef} onSubmit={handleFormSubmit} className="contact-form">
              <div className="form-row">
                <input type="text" name="user_name" placeholder="Your Name" required className="form-control" />
                <input type="email" name="user_email" placeholder="Your Email" required className="form-control" />
              </div>
              <div className="form-row">
                <input type="text" name="user_phone" placeholder="Phone Number" className="form-control" />
                <input type="text" name="project_type" placeholder="Project Type" className="form-control" />
              </div>
              <div className="form-group">
                <input type="text" name="subject" placeholder="Subject" required className="form-control" />
              </div>
              <div className="form-group">
                <textarea name="message" placeholder="Your Message" required className="form-control"></textarea>
              </div>
              <button type="submit" className="btn-submit" disabled={isSending}>
                {isSending ? <div className="spinner"></div> : <><FaPaperPlane /> Send Message</>}
              </button>
            </form>
          </div>
        </section>

        {/* FOOTER */}
        <footer>
          <div className="footer-socials">
            <a href="https://linkedin.com/in/sameera-m" target="_blank" rel="noreferrer" className="social-btn"><FaLinkedin /></a>
            <a href="https://github.com/sameera0602" target="_blank" rel="noreferrer" className="social-btn"><FaGithub /></a>
          </div>
          <p className="footer-text">© {new Date().getFullYear()} Sameera M. All Rights Reserved.</p>
        </footer>

      </div>
    </div>
  );
}

export default App;
