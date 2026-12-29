import { useState } from 'react';
import './App.css';
import profilePhoto from './assets/profile.jpg';

function App() {
  const [inquiryStatus, setInquiryStatus] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeProjectFilter, setActiveProjectFilter] = useState('All');
  const skills = [
    'Python',
    'HTML',
    'CSS',
    'C',
    'C++',
    'React.js',
    'Django',
    'Figma',
  ];

  const projects = [
    {
      number: '01',
      title: 'Book a Doctor',
      category: 'Web Development',
      description:
        'An online doctor appointment booking system with patient registration, doctor availability, appointment booking and doctor dashboard.',
      myContribution:
        'Worked on an online appointment booking system covering patient registration, doctor availability, appointment booking and the doctor dashboard.',
      features: [
      'Patient Registration',
      'Doctor Availability',
      'Appointment Booking',
      'Doctor Dashboard',
    ],
    technologies: [
    'React.js',
    'JavaScript',
    'Axios',
    'React Router',
    'Node.js',
    'Express.js',
    'MongoDB',
    'Mongoose',
    'JWT',
  ],
      link: 'https://github.com/vaishnavi-2104-ctrl/Book-A-Doctor',
    },
    {
      number: '02',
      title: 'Corizo Minor Project',
      category: 'AI Project',
      description:
        'A minor project developed as part of my online internship at Corizo.',
        myContribution:
          'Worked on an AI-based minor project during my internship at Corizo.',
        features: [
      'AI-Based Minor Project',
      'Corizo Internship',
    ],
    technologies: [
  'Python',
  'Streamlit',
  'Pandas',
  'NumPy',
  'Scikit-learn',
  'XGBoost',
  'LightGBM',
],
        link: 'https://github.com/vaishnavi-2104-ctrl/corizo-minor-project',
    },
    {
      number: '03',
      title: 'Corizo Major Project',
      category: 'AI Project',
      description:
        'A major AI-based project completed during my Corizo internship.',
      myContribution:
        'Completed an AI-based major project during my Corizo internship.',
      features: [
      'AI-Based Major Project',
      'Practical Project Experience',
    ],
    technologies: [
  'Python',
  'Streamlit',
  'Pandas',
  'NumPy',
  'Scikit-learn',
  'XGBoost',
  'Plotly',
],
        link: 'https://github.com/vaishnavi-2104-ctrl/corizo-major-project',
    },
    {
      number: '04',
      title: 'AI Drone',
      category: 'Hackathon Project',
      description:
        'An AI-based drone project developed as part of a hackathon.',
      myContribution:
        'Worked on an AI-based disaster rescue drone project as part of a hackathon.',
      features: [
      'AI-Based Drone Project',
      'Hackathon Participation',
    ],
     technologies: [
    'JavaScript',
    'HTML',
    'CSS',
    'Python',
  ],
        link: 'https://github.com/vaishnavi-2104-ctrl/AI-Drone',
    },
    {
      number: '05',
      title: 'Cynaris Project',
      category: 'Internship Project',
      description:
        'A project completed during my internship at Cynaris.',
       myContribution:
        'Completed a project as part of my practical internship experience at Cynaris.',
      features: [
      'Internship Project',
      'Practical Development Experience',
    ],
    technologies: [
  'Python',
  'FastAPI',
  'Streamlit',
  'Ollama',
  'SQLite',
  'SQLAlchemy',
  'Scikit-learn',
],
        link: 'https://github.com/vaishnavi-2104-ctrl/Cynaris-my-project',
    },
    {
      number: '06',
      title: 'Cynaris Client Project',
      category: 'Client Project',
      description:
        'A client project developed as part of my practical development experience.',
      myContribution:
        'Worked on a client project as part of my practical development experience at Cynaris.',
      features: [
      'Client Project',
      'Client-Oriented Development',
    ],
    technologies: [
  'Python',
  'Flask',
  'HTML5',
  'CSS3',
  'JavaScript',
  'Chart.js',
  'Scikit-learn',
  'SQLite',
],
        link: 'https://github.com/vaishnavi-2104-ctrl/Client-project-cynaris',
    },
  ];
  const projectFilters = [
  'All',
  'Web Development',
  'AI Project',
  'Internship Project',
  'Hackathon Project',
  'Client Project',
];

// MY CERTIFICATES

const certificates = [

  {
    number: '01',
    title: 'Data Science',
    organization: 'Corizo',
    category: 'Course Certificate',
    file: '/Corizo-Data Science Certificate.pdf',
  },

  {
    number: '02',
    title: 'Machine Learning',
    organization: 'Corizo',
    category: 'Course Certificate',
    file: '/Corizo-Machine Learning Certifcate.pdf',
  },

  {
    number: '03',
    title: 'Web Development',
    organization: 'Corizo',
    category: 'Course Certificate',
    file: '/Corizo-Web Development Certificate.jpeg',
  },

  {
  number: '04',
  title: 'Nasscom Internship',
  organization: 'SmartBridge and MongoDB',
  category: 'Internship Certificate',
  file: '/Nasscom Certificate.pdf',
},

];

const filteredProjects =
  activeProjectFilter === 'All'
    ? projects
    : projects.filter(
        (project) => project.category === activeProjectFilter
      );

  return (
    <div className="portfolio">

      {/* NAVBAR */}

<nav className="navbar">

  <a href="#home" className="logo">
    V<span></span>
  </a>

  <button
    type="button"
    className="menu-toggle"
    onClick={() => setMenuOpen(!menuOpen)}
    aria-label="Toggle navigation menu"
    aria-expanded={menuOpen}
  >
    {menuOpen ? '✕' : '☰'}
  </button>

  <div className={`nav-links ${menuOpen ? 'mobile-open' : ''}`}>

    <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
    <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
    <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
    <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
    <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
    <a href="#certifications & achievements" onClick={() => setMenuOpen(false)}>Certifications & Achievements</a>
    <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
    <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>

  </div>

  <a href="#contact" className="nav-button">
    Let's Talk ↗
  </a>

</nav>

      {/* HOME */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="small-heading">
            ✦ WELCOME TO MY PORTFOLIO
          </p>

          <div className="availability-badge">
        <span className="availability-dot"></span>
           Available for Freelance Projects
          </div>

          <h1>
            Hi, I'm <span>Vaishnavi </span>
          </h1>

          <h2>
            Web Developer & <br />
            <span>Programmer</span>
          </h2>

          <p className="hero-description">
            I build modern, responsive websites and user-friendly
            web applications with creativity and passion.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              View My Work ↗
            </a>

            <a href="#contact" className="secondary-button">
              Hire Me ↗
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/vaishnavi-2104-ctrl"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/vaishnavi-r-v-888107337/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="glow-circle"></div>
          <div className="profile-card">

  <img
    src={profilePhoto}
    alt="My Profile"
    className="profile-photo"
  />

  <p>WEB DEVELOPER • UI DESIGNER</p>

</div>
          <div className="floating-tag">✦ Building Ideas</div>
        </div>
      </section>

      {/* PORTFOLIO HIGHLIGHTS */}

<section className="highlights-section">

  <div className="highlights-container">

    <div className="highlight-stat">
      <h3>06<span>+</span></h3>
      <p>Featured Projects</p>
    </div>

    <div className="highlight-stat">
      <h3>03</h3>
      <p>Internship Experiences</p>
    </div>

    <div className="highlight-stat">
      <h3>02</h3>
      <p>Revision Rounds</p>
    </div>

  </div>

</section>

      {/* ABOUT */}
      <section className="section about-section" id="about">
        <p className="section-label"> GET TO KNOW ME</p>
        <h2 className="section-title">
          About <span>Me</span>
        </h2>

        <div className="about-content">
         <div className="about-box">

  <div className="about-visual-content">

    <span className="about-kicker">
       A LITTLE ABOUT MY WORK
    </span>

    <h3>
      Designing & Building
      <br />
      <span>Digital Experiences.</span>
    </h3>

    <p>
      Creating responsive websites and
      meaningful digital solutions.
    </p>

    <div className="about-visual-footer">
      <span>WEB DEVELOPMENT</span>
      <span>UI DESIGN</span>
    </div>

  </div>

</div>

          <div className="about-text">

  <h3>
    Building ideas into meaningful digital experiences.
  </h3>

  <p>
    I'm a passionate college student and aspiring web
    developer who enjoys creating modern, responsive
    websites and user-friendly web applications.
  </p>

  <p>
    I work with Python, HTML, CSS, C, C++, React.js
    and Django. I also enjoy designing attractive
    website interfaces using Figma.
  </p>

  <p>
    My practical experience includes academic projects,
    internships, hackathon participation and client
    project development. I believe in continuous learning
    and delivering quality work.
  </p>

  <div className="about-strengths">

    <div>
      <span>01</span>
      <p>Responsive Development</p>
    </div>

    <div>
      <span>02</span>
      <p>Creative UI Design</p>
    </div>

    <div>
      <span>03</span>
      <p>Project Commitment</p>
    </div>

  </div>

  <a href="#contact" className="primary-button">
    Hire Me ↗
  </a>
  <a
  href="/Vaishnavi-Resume.pdf"
  download
  className="secondary-button resume-button"
>
  Download Resume ↓
</a>

</div>
</div>
      </section>

      {/* SKILLS */}
      <section className="section skills-section" id="skills">
        <p className="section-label">WHAT I WORK WITH</p>
        <h2 className="section-title">
          My <span>Skills</span>
        </h2>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={skill}>
              <span className="skill-number">
                0{index + 1}
              </span>
              <h3>{skill}</h3>
              <span className="skill-arrow">↗</span>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE SECTION */}

<section className="section experience-section" id="experience">

  <p className="section-label">
    MY PROFESSIONAL JOURNEY
  </p>

  <h2 className="section-title">
    Experience & <span>Internships</span>
  </h2>

  <p className="section-description">
    My practical learning journey through internships,
    projects and hackathon participation.
  </p>

  <div className="experience-grid">

    <div className="experience-card">
      <span className="experience-number">01</span>
      <h3>Corizo Online Internship</h3>
      <p>
        Completed one minor and one major AI-based project
        during my online internship.
      </p>
    </div>

    <div className="experience-card">
      <span className="experience-number">02</span>
      <h3>Hybrid Internship - Bangalore</h3>
      <p>
        Worked on two AI-based projects during my
        hybrid internship experience at Cynaris.
      </p>
    </div>

    <div className="experience-card">
      <span className="experience-number">03</span>
      <h3>Nasscom Online Internship</h3>
      <p>
         Developed Book a Doctor, an online appointment
      booking system with patient registration,
      doctor availability and appointment management.
      </p>
    </div>

    <div className="experience-card">
      <span className="experience-number">04</span>
      <h3>Hackathon Participation</h3>
      <p>
        Developed an AI Drone project as part
        of a hackathon.
      </p>
    </div>

  </div>

</section>

{/* PROJECTS SECTION */}

<section className="section projects-section" id="projects">

  <p className="section-label">MY WORK AND ACHIEVEMENTS</p>

  <h2 className="section-title">
    Featured <span>Projects</span>
  </h2>

  <p className="section-description project-intro">
    Explore my projects, practical experience,
    technical learning and development work.
  </p>

  {/* PROJECT CATEGORY FILTERS */}

<div className="project-filters">

  {projectFilters.map((filter) => (

    <button
      key={filter}
      className={`filter-button ${
        activeProjectFilter === filter ? 'active' : ''
      }`}
      onClick={() => setActiveProjectFilter(filter)}
      type="button"
    >
      {filter === 'All' ? 'All Projects' : filter}
    </button>

  ))}

</div>

  <div className="projects-grid">

    {filteredProjects.map((project) => (

      <div
        className={`project-card ${
          project.number === '01' ? 'featured-project-card' : ''
        }`}
        key={project.number}
      >

        <div className="project-top">
          <span>{project.number}</span>

          <span className="project-category">
            {project.category}
          </span>
        </div>

        <h3>{project.title}</h3>

        <p>{project.description}</p>

        <div className="project-highlights">

  <h4>
    {project.number === '01' ? 'Key Features' : 'Project Highlights'}
  </h4>

  <div className="highlight-list">

    {project.features.map((feature, index) => (

      <span className="highlight-item" key={index}>
        <span className="highlight-icon">✦</span>
        {feature}
      </span>

    ))}

  </div>

</div>

 {/* TECHNOLOGIES USED */}

        {project.technologies && (
          <div className="project-technologies">

            <h4>Technologies Used</h4>

            <div className="technology-list">

              {project.technologies.map((tech) => (
                <span className="technology-tag" key={tech}>
                  {tech}
                </span>
              ))}

            </div>

          </div>
        )}

<button
  type="button"
  className="project-details-button"
  onClick={() => setSelectedProject(project)}
>
  View Details +
</button>

        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="project-link"
        >
          View Project ↗
        </a>

      </div>

    ))}

  </div>

  

</section>

{/* CERTIFICATIONS SECTION */}

<section className="section certifications-section" id="certifications">

  <p className="section-label">
    MY LEARNING JOURNEY
  </p>

  <h2 className="section-title">
    Certifications & <span>Achievements</span>
  </h2>

  <p className="section-description certification-intro">
    Explore my professional courses, technical learning
    and certifications.
  </p>

 <div className="certifications-grid">

  {certificates.map((certificate) => (

    <div className="certificate-card" key={certificate.number}>

      <div className="certificate-icon">
        ✦
      </div>

      <span className="certificate-number">
        CERTIFICATE {certificate.number}
      </span>

      <h3>{certificate.title}</h3>

      <p>
        Issued by: {certificate.organization}
      </p>

      <span className="certificate-type">
        {certificate.category}
      </span>

      {/* CERTIFICATE BUTTONS */}

      <div className="certificate-actions">

        <a
          href={certificate.file}
          target="_blank"
          rel="noopener noreferrer"
          className="certificate-button"
        >
          View Certificate ↗
        </a>

        <a
          href={certificate.file}
          download
          className="certificate-download"
        >
          Download PDF ↓
        </a>

      </div>

    </div>

  ))}

</div>

</section>

{/* SERVICES SECTION */}

<section className="section services-section" id="services">

  <p className="section-label">WHAT I CAN DO FOR YOU</p>

  <h2 className="section-title">
    My <span>Services</span>
  </h2>

  <p className="section-description services-intro">
    I help businesses and individuals turn their ideas
    into attractive and functional digital experiences.
  </p>

  <div className="services-grid">

    <div className="service-card">

      <span className="service-number">01</span>

      <h3>Responsive Website Development</h3>

      <p>
        Creating modern and responsive websites that
        work smoothly on desktops, tablets and mobile phones.
      </p>

      <div className="service-tags">
        <span>HTML</span>
        <span>CSS</span>
        <span>React.js</span>
        <span>Django</span>
      </div>

    </div>

    <div className="service-card">

      <span className="service-number">02</span>

      <h3>Figma UI Design</h3>

      <p>
        Designing clean, creative and user-friendly
        website interfaces with attractive layouts.
      </p>

      <div className="service-tags">
        <span>Figma</span>
        <span>UI Design</span>
        <span>Web Layout</span>
      </div>

    </div>

    <div className="service-card">

      <span className="service-number">03</span>

      <h3>Website Maintenance</h3>

      <p>
        Helping with website updates, small improvements
        and maintenance after project delivery.
      </p>

      <div className="service-tags">
        <span>Updates</span>
        <span>Bug Fixes</span>
        <span>Improvements</span>
      </div>

    </div>

  </div>

  <div className="service-promise">

    <h3>What You Can Expect</h3>

    <div className="promise-items">

      <div>
        <span>✦</span>
        <p>On-time project delivery</p>
      </div>

      <div>
        <span>✦</span>
        <p>2 rounds of revisions</p>
      </div>

      <div>
        <span>✦</span>
        <p>Small post-delivery maintenance support</p>
      </div>

    </div>

  </div>

</section>

{/* HOW I WORK SECTION */}

<section className="section process-section" id="process">

  <p className="section-label">MY WORKING APPROACH</p>

  <h2 className="section-title">
    How I <span>Work</span>
  </h2>

  <p className="section-description process-intro">
    A simple and transparent process to turn your ideas
    into a professional website.
  </p>

  <div className="process-grid">

    <div className="process-card">
      <span className="process-number">01</span>
      <h3>Requirement Discussion</h3>
      <p>
        I understand your business, website requirements,
        preferences and project goals.
      </p>
    </div>

    <div className="process-card">
      <span className="process-number">02</span>
      <h3>Figma Design</h3>
      <p>
        I prepare a website design based on your requirements
        and share it for your feedback.
      </p>
    </div>

    <div className="process-card">
      <span className="process-number">03</span>
      <h3>Website Development</h3>
      <p>
        I convert the approved design into a responsive
        website using suitable technologies.
      </p>
    </div>

    <div className="process-card">
      <span className="process-number">04</span>
      <h3>Testing & Delivery</h3>
      <p>
        I test the website, make agreed revisions
        and deliver the completed project.
      </p>
    </div>

  </div>

</section>

{/* WHY CHOOSE ME SECTION */}

<section className="section why-section" id="why-choose-me">

  <p className="section-label">WHY WORK WITH ME</p>

  <h2 className="section-title">
    Why Choose <span>Me?</span>
  </h2>

  <p className="section-description why-intro">
    My focus is on understanding your requirements
    and creating websites that match your expectations.
  </p>

  <div className="why-grid">

    <div className="why-card">
      <span className="why-number">01</span>
      <h3>Responsive Websites</h3>
      <p>
        Websites designed to work smoothly on mobiles,
        tablets and desktop devices.
      </p>
    </div>

    <div className="why-card">
      <span className="why-number">02</span>
      <h3>Creative Figma Designs</h3>
      <p>
        Clean and attractive website designs based on
        your requirements and preferences.
      </p>
    </div>

    <div className="why-card">
      <span className="why-number">03</span>
      <h3>On-Time Delivery</h3>
      <p>
        I focus on completing projects within
        the agreed timeline.
      </p>
    </div>

    <div className="why-card">
      <span className="why-number">04</span>
      <h3>Two Revision Rounds</h3>
      <p>
        Two rounds of revisions to help make
        the delivered website match your expectations.
      </p>
    </div>

    <div className="why-card">
      <span className="why-number">05</span>
      <h3>Post-Delivery Support</h3>
      <p>
        Assistance with small maintenance issues
        after project delivery.
      </p>
    </div>

  </div>

</section>

{/* FAQ SECTION */}

<section className="section faq-section" id="faq">

  <p className="section-label">GOT QUESTIONS?</p>

  <h2 className="section-title">
    Frequently Asked <span>Questions</span>
  </h2>

  <p className="section-description faq-intro">
    Here are some common questions about my services
    and working process.
  </p>

  <div className="faq-container">

    <details className="faq-item">
      <summary>
        What services do you provide?
        <span>＋</span>
      </summary>
      <p>
        I provide responsive website development,
        Figma UI design and small website maintenance support.
      </p>
    </details>

    <details className="faq-item">
      <summary>
        Will my website work on mobile phones?
        <span>＋</span>
      </summary>
      <p>
        Yes! I develop responsive websites that adapt
        to mobile phones, tablets and desktop screens.
      </p>
    </details>

    <details className="faq-item">
      <summary>
        How many revisions do you provide?
        <span>＋</span>
      </summary>
      <p>
        I provide two rounds of revisions to help
        ensure the website meets your expectations.
      </p>
    </details>

    <details className="faq-item">
      <summary>
        How much do you charge for a website?
        <span>＋</span>
      </summary>
      <p>
        Pricing depends on the website requirements,
        number of pages and functionality.
        I'll provide an estimate before starting the project.
      </p>
    </details>

    <details className="faq-item">
      <summary>
        How long will it take to complete my project?
        <span>＋</span>
      </summary>
      <p>
        The timeline depends on the project size and
        requirements. I'll discuss the delivery timeline
        before starting.
      </p>
    </details>

    <details className="faq-item">
      <summary>
        Do you provide support after delivery?
        <span>＋</span>
      </summary>
      <p>
        Yes! I can help with small maintenance issues
        after delivering the website.
      </p>
    </details>

  </div>

</section>

      {/* CONTACT */}
      <section className="section contact-section" id="contact">
        <p className="section-label">HAVE A PROJECT IN MIND?</p>

        <h2 className="section-title">
          Contact <span>Me</span>
        </h2>

        <p className="section-description">
          Have a website idea or a project? I'd love to hear
          from you. Let's work together!
        </p>

        <div className="contact-message">

  <h3>Have an Idea? Let's Discuss It.</h3>

  <p>
    Tell me about your business, your website requirements
    and the features you need. Together, we can turn
    your idea into a functional digital experience.
  </p>

  <span>✦ Every great website starts with an idea.</span>

</div>

        {/* PROJECT INQUIRY FORM */}

<form
  className="inquiry-form"
  onSubmit={(event) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const name = data.get('name');
    const email = data.get('email');
    const service = data.get('service');
    const budget = data.get('budget');
    const timeline = data.get('timeline');
    const message = data.get('message');
    const features = data.getAll('features');

    const subject = `New Project Inquiry from ${name}`;

    const body = `
Name: ${name}
Email: ${email}
Service Required: ${service}
Estimated Budget: ${budget || 'Not specified'}
Expected Timeline: ${timeline}

Required Features:
${features.length ? features.join(', ') : 'Not specified'}

Project Details:
${message}
    `;

    window.location.href =
      `mailto:vaishuviswa21@gmail.com?
      subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }}
>

  setInquiryStatus(
  'Your email application should open with your project details. Please review and click Send.'
);

  <div className="inquiry-row">

    <div className="inquiry-field">
      <label>Your Name</label>
      <input
        type="text"
        name="name"
        placeholder="Enter your name"
        required
      />
    </div>

    <div className="inquiry-field">
      <label>Email Address</label>
      <input
        type="email"
        name="email"
        placeholder="Enter your email"
        required
      />
    </div>

  </div>

  <div className="inquiry-row">

    <div className="inquiry-field">
      <label>Service Required</label>

      <select name="service" required>
        <option value="">Choose a service</option>
        <option>Responsive Website Development</option>
        <option>Figma UI Design</option>
        <option>Website Maintenance</option>
        <option>Other</option>
      </select>

    </div>

    <div className="inquiry-field">
  <label>Estimated Budget</label>

  <select name="budget">
    <option value="">Select your budget</option>
    <option value="Below ₹5,000">Below ₹5,000</option>
    <option value="₹5,000 - ₹10,000">₹5,000 - ₹10,000</option>
    <option value="₹10,000 - ₹20,000">₹10,000 - ₹20,000</option>
    <option value="₹20,000+">₹20,000+</option>
    <option value="Not Sure Yet">Not Sure Yet</option>
  </select>
</div>

  </div>

  {/* PROJECT TIMELINE */}

<div className="inquiry-field">

  <label>Expected Project Timeline</label>

  <select name="timeline" required>

    <option value="">Select your timeline</option>
    <option value="Within 1 Week">Within 1 Week</option>
    <option value="1 - 2 Weeks">1 - 2 Weeks</option>
    <option value="2 - 4 Weeks">2 - 4 Weeks</option>
    <option value="1 Month or More">1 Month or More</option>
    <option value="Flexible">Flexible</option>

  </select>

</div>

  {/* WEBSITE REQUIREMENTS CHECKLIST */}

<div className="inquiry-field requirements-field">

  <label>
    What features do you need? (Select all that apply)
  </label>

  <div className="requirements-grid">

    <label className="requirement-option">
      <input type="checkbox" name="features" value="Responsive Design" />
      <span>Responsive Design</span>
    </label>

    <label className="requirement-option">
      <input type="checkbox" name="features" value="Contact Form" />
      <span>Contact Form</span>
    </label>

    <label className="requirement-option">
      <input type="checkbox" name="features" value="User Login and Registration" />
      <span>User Login & Registration</span>
    </label>

    <label className="requirement-option">
      <input type="checkbox" name="features" value="Booking System" />
      <span>Booking System</span>
    </label>

    <label className="requirement-option">
      <input type="checkbox" name="features" value="Admin Dashboard" />
      <span>Admin Dashboard</span>
    </label>

    <label className="requirement-option">
      <input type="checkbox" name="features" value="E-commerce Website" />
      <span>E-commerce Website</span>
    </label>

    <label className="requirement-option">
      <input type="checkbox" name="features" value="Not Sure Yet" />
      <span>Not Sure Yet</span>
    </label>

  </div>

</div>

  <div className="inquiry-field">
    <label>Tell Me About Your Project</label>

    <textarea
      name="message"
      placeholder="Describe your website requirements..."
      required
    ></textarea>

  </div>

  <button type="submit" className="primary-button">
    Send Project Inquiry ↗
  </button>

  {inquiryStatus && (
  <p className="form-success" role="status">
    {inquiryStatus}
  </p>
)}

  <p className="form-note">
    Your details will be prepared in an email.
    You can review and send it using your email application.
  </p>

</form>

        <a
          href="mailto:vaishuviswa21@gmail.com"
          className="primary-button"
        >
          Email Me ↗
        </a>

        <div className="contact-links">
          

        <a
    href="https://github.com/vaishnavi-2104-ctrl"
    target="_blank"
    rel="noopener noreferrer"
    className="primary-button"
  >
    GitHub ↗
  </a>

  <a
    href="https://www.linkedin.com/in/vaishnavi-r-v-888107337/"
    target="_blank"
    rel="noopener noreferrer"
    className="primary-button"
  >
    LinkedIn ↗
  </a>

        </div>
      </section>

      {/* PROJECT DETAILS POPUP */}

{selectedProject && (

  <div
    className="project-modal-overlay"
    onClick={() => setSelectedProject(null)}
  >

    <div
      className="project-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(event) => event.stopPropagation()}
    >

      <button
        className="project-modal-close"
        onClick={() => setSelectedProject(null)}
        aria-label="Close project details"
      >
        ×
      </button>

      <p className="section-label">
        {selectedProject.category}
      </p>

      <h2 id="project-modal-title">
        {selectedProject.title}
      </h2>

      <div className="modal-divider"></div>

      <h3>Project Overview</h3>

      <p className="modal-description">
        {selectedProject.description}
      </p>

      {/* MY CONTRIBUTION */}

{selectedProject.myContribution && (
  <div className="modal-contribution">

    <h3>My Contribution</h3>

    <p>
      {selectedProject.myContribution}
    </p>

  </div>
)}

      <h3>Project Highlights</h3>

      <div className="modal-features">

        {selectedProject.features.map((feature, index) => (

          <div key={index} className="modal-feature">
            <span>✦</span>
            {feature}
          </div>

        ))}

      </div>

      {selectedProject.technologies && (

        <>
          <h3>Technologies Used</h3>

          <div className="technology-list">

            {selectedProject.technologies.map((tech) => (

              <span className="technology-tag" key={tech}>
                {tech}
              </span>

            ))}

          </div>
        </>

      )}

      <a
        href={selectedProject.link}
        target="_blank"
        rel="noopener noreferrer"
        className="primary-button modal-github-button"
      >
        View Project on GitHub ↗
      </a>

    </div>

  </div>

)}

      {/* PROFESSIONAL FOOTER */}

<footer className="site-footer">

  <div className="footer-main">

    {/* BRAND */}

    <div className="footer-brand">

      <a href="#home" className="footer-logo">
        V<span></span>
      </a>

      <h3>Let's Build Something Great</h3>

      <p>
        Creating responsive websites and meaningful
        digital experiences with creativity and passion.
      </p>

    </div>

    {/* QUICK LINKS */}

    <div className="footer-navigation">

      <h4>Quick Links</h4>

      <a href="#home">Home</a>
      <a href="#about">About</a>
      <a href="#skills">Skills</a>
      <a href="#experience">Experience</a>
      <a href="#projects">Projects</a>
      <a href="#certifications">Certificates & Achievements</a>
      <a href="#services">Services</a>
      <a href="#process">How I Work</a>
      <a href="#why-choose-me">Why Choose Me</a>
      <a href="#faq">FAQ</a>
      <a href="#contact">Contact</a>

    </div>

    {/* SOCIAL LINKS */}

    <div className="footer-social">

      <h4>Connect With Me</h4>

      <a
        href="https://github.com/vaishnavi-2104-ctrl"
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub ↗
      </a>

      <a
        href="https://www.linkedin.com/in/vaishnavi-r-v-888107337/"
        target="_blank"
        rel="noopener noreferrer"
      >
        LinkedIn ↗
      </a>

      <a href="mailto:vaishuviswa21@gmail.com">
        Email Me ↗
      </a>

    </div>

  </div>

  {/* FOOTER BOTTOM */}

  <div className="footer-bottom">

    <p>
      © {new Date().getFullYear()} Vaishnavi. All Rights Reserved.
    </p>

    <a href="#home">
      Back to Top ↑
    </a>

  </div>

</footer>

      {/* BACK TO TOP BUTTON */}

<a
  href="#home"
  className="back-to-top"
  aria-label="Back to top"
  title="Back to top"
>
  ↑
</a>

    </div>
  );
}

export default App;