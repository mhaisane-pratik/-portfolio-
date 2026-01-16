import "./Projects.css";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Consolidated all FontAwesome imports here
// REMOVED FaListCheck to fix the crash
import {
  FaGithub,
  FaExternalLinkAlt,
  FaCode,
  FaServer,
  FaMobile,
  FaPlayCircle,
  FaDatabase,
  FaReact,
  FaNodeJs,
  FaAws,
  FaJava,
  FaPython,
  FaDocker,
  FaChartLine,
  FaShoppingCart,
  FaCalendarAlt,
  FaShoppingBag,
  FaRocket,
  FaStar,
  FaClock,
  FaUsers,
  FaShieldAlt,
  FaBolt,
  FaCloud,
  FaCreditCard
} from "react-icons/fa";

import {
  SiMongodb,
  SiPostgresql,
  SiSpringboot,
  SiSocketdotio,
  SiRedux,
  SiTypescript,
  SiTailwindcss,
  SiNextdotjs,
  SiGraphql,
  SiRedis,
  SiKubernetes
} from "react-icons/si";

function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const [showDemo, setShowDemo] = useState(false);

  const projects = [
    {
      id: 1,
      title: "Stock Trading Platform",
      description:
        "A sophisticated stock trading platform with real-time market data, advanced charting, portfolio management, and secure trading capabilities. Built with microservices architecture for high scalability.",
      category: "fullstack",
      image:
        "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80",
      technologies: [
        { name: "React", icon: <FaReact />, color: "#61DAFB" },
        { name: "Node.js", icon: <FaNodeJs />, color: "#339933" },
        { name: "MongoDB", icon: <SiMongodb />, color: "#47A248" },
        { name: "Socket.io", icon: <SiSocketdotio />, color: "#010101" },
        { name: "TypeScript", icon: <SiTypescript />, color: "#3178C6" },
        { name: "AWS", icon: <FaAws />, color: "#FF9900" }
      ],
      github: "https://github.com/pratik-stock-trading",
      live: "https://stocktrading.pratik.com",
      demoVideo: "https://www.youtube.com/embed/7wtfhZwyrcc",
      features: [
        "Real-time stock price updates",
        "Interactive charts with technical indicators",
        "Portfolio tracking and analysis",
        "Paper trading for practice",
        "Advanced order types (Limit, Stop, Market)",
        "Secure JWT authentication",
        "Real-time notifications",
        "Multi-language support"
      ],
      status: "Live",
      timeline: "4 months",
      teamSize: "3 developers",
      challenges: [
        "Handling real-time data streams",
        "Implementing secure payment gateway",
        "Optimizing chart rendering performance"
      ],
      achievements: [
        "99.9% uptime",
        "1000+ active users",
        "Reduced latency by 60%"
      ]
    },
    {
      id: 2,
      title: "IPL Auction System",
      description:
        "An interactive IPL auction simulation platform with real-time bidding, team management, player statistics, and dynamic budget allocation. Features live auction room and comprehensive admin panel.",
      category: "fullstack",
      image:
        "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80",
      technologies: [
        { name: "Next.js", icon: <SiNextdotjs />, color: "#000000" },
        { name: "TypeScript", icon: <SiTypescript />, color: "#3178C6" },
        { name: "Node.js", icon: <FaNodeJs />, color: "#339933" },
        { name: "PostgreSQL", icon: <SiPostgresql />, color: "#336791" },
        { name: "GraphQL", icon: <SiGraphql />, color: "#E10098" },
        { name: "Redis", icon: <SiRedis />, color: "#DC382D" }
      ],
      github: "https://github.com/pratik-ipl-auction",
      live: "https://iplauction.pratik.com",
      demoVideo: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      features: [
        "Real-time auction room with WebSocket",
        "Player database with detailed statistics",
        "Team budget management",
        "Bid history and analytics",
        "Admin panel for auction control",
        "Responsive design for all devices",
        "Social login integration",
        "Real-time chat during auctions"
      ],
      status: "Live",
      timeline: "3 months",
      teamSize: "2 developers",
      challenges: [
        "Synchronizing real-time bidding",
        "Managing concurrent users",
        "Handling large player database"
      ],
      achievements: [
        "500+ concurrent users",
        "0.2s response time",
        "Featured in tech blogs"
      ]
    },
    {
      id: 3,
      title: "Institute Scheduling System",
      description:
        "A comprehensive scheduling system for educational institutions built with microservices architecture. Features automated timetable generation, room allocation, faculty management, and conflict resolution.",
      category: "backend",
      image:
        "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&q=80",
      technologies: [
        { name: "Spring Boot", icon: <SiSpringboot />, color: "#6DB33F" },
        { name: "Java", icon: <FaJava />, color: "#007396" },
        { name: "Docker", icon: <FaDocker />, color: "#2496ED" },
        { name: "Kubernetes", icon: <SiKubernetes />, color: "#326CE5" },
        { name: "PostgreSQL", icon: <SiPostgresql />, color: "#336791" },
        { name: "Redis", icon: <SiRedis />, color: "#DC382D" }
      ],
      github: "https://github.com/pratik-scheduling-system",
      live: "https://scheduling.pratik.com",
      demoVideo: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      features: [
        "Automated timetable generation",
        "Room allocation optimization",
        "Faculty preference management",
        "Conflict detection and resolution",
        "RESTful API with Swagger documentation",
        "Microservices architecture",
        "Load balancing with Nginx",
        "Comprehensive logging and monitoring"
      ],
      status: "Live",
      timeline: "5 months",
      teamSize: "4 developers",
      challenges: [
        "Designing efficient scheduling algorithms",
        "Managing microservices communication",
        "Ensuring data consistency"
      ],
      achievements: [
        "Reduced scheduling time by 80%",
        "Handles 50,000+ schedules",
        "99.5% accuracy rate"
      ]
    },
    {
      id: 4,
      title: "Cake Shop E-commerce",
      description:
        "A complete e-commerce platform for a premium cake shop with custom cake designer, online ordering, payment processing, and delivery tracking. Features beautiful UI and seamless user experience.",
      category: "fullstack",
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
      technologies: [
        { name: "React", icon: <FaReact />, color: "#61DAFB" },
        { name: "Node.js", icon: <FaNodeJs />, color: "#339933" },
        { name: "MongoDB", icon: <SiMongodb />, color: "#47A248" },
        { name: "Redux", icon: <SiRedux />, color: "#764ABC" },
        { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "#38B2AC" },
        { name: "Stripe", icon: <FaCreditCard />, color: "#6772E5" }
      ],
      github: "https://github.com/pratik-cake-shop",
      live: "https://cakeshop.pratik.com",
      demoVideo: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      features: [
        "Custom cake designer tool",
        "Online payment integration",
        "Real-time order tracking",
        "Admin dashboard for inventory",
        "Customer reviews and ratings",
        "Wishlist and favorites",
        "Promotional discount system",
        "Mobile-first responsive design"
      ],
      status: "Live",
      timeline: "2 months",
      teamSize: "2 developers",
      challenges: [
        "Implementing custom cake designer",
        "Payment gateway integration",
        "Inventory management system"
      ],
      achievements: [
        "200+ monthly orders",
        "4.8/5 customer rating",
        "30% increase in sales"
      ]
    },
    {
      id: 5,
      title: "Advanced Task Manager",
      description:
        "A productivity application with team collaboration, smart reminders, analytics, and integration capabilities. Built for both individual and team productivity with advanced features.",
      category: "fullstack",
      image:
        "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=800&q=80",
      technologies: [
        { name: "React", icon: <FaReact />, color: "#61DAFB" },
        { name: "Python", icon: <FaPython />, color: "#3776AB" },
        { name: "PostgreSQL", icon: <SiPostgresql />, color: "#336791" },
        { name: "Django", icon: <FaPython />, color: "#092E20" },
        { name: "WebSocket", icon: <SiSocketdotio />, color: "#010101" },
        { name: "Chart.js", icon: <FaChartLine />, color: "#FF6384" }
      ],
      github: "https://github.com/pratik-task-manager",
      live: "https://taskmanager.pratik.com",
      demoVideo: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      features: [
        "Team collaboration workspace",
        "Smart due date reminders",
        "Productivity analytics dashboard",
        "File attachment support",
        "Real-time task updates",
        "Calendar integration",
        "Recurring tasks",
        "Priority-based task sorting"
      ],
      status: "Live",
      timeline: "3 months",
      teamSize: "2 developers",
      challenges: [
        "Real-time synchronization",
        "Complex permission system",
        "Performance optimization"
      ],
      achievements: [
        "10,000+ active users",
        "95% user satisfaction",
        "Featured in productivity apps list"
      ]
    },
    {
      id: 6,
      title: "Cloud API Gateway",
      description:
        "A high-performance API gateway with advanced features like rate limiting, authentication, load balancing, and comprehensive monitoring. Built for microservices architecture.",
      category: "backend",
      image:
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
      technologies: [
        { name: "Node.js", icon: <FaNodeJs />, color: "#339933" },
        { name: "Redis", icon: <SiRedis />, color: "#DC382D" },
        { name: "Docker", icon: <FaDocker />, color: "#2496ED" },
        { name: "Kubernetes", icon: <SiKubernetes />, color: "#326CE5" },
        { name: "Nginx", icon: <FaServer />, color: "#009639" },
        { name: "Prometheus", icon: <FaChartLine />, color: "#E6522C" }
      ],
      github: "https://github.com/pratik-api-gateway",
      live: "https://api.pratik.com",
      demoVideo: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      features: [
        "Rate limiting and throttling",
        "JWT authentication & authorization",
        "Load balancing across services",
        "Request/response logging",
        "Circuit breaker pattern",
        "Service discovery",
        "Health check monitoring",
        "API analytics and metrics"
      ],
      status: "Live",
      timeline: "4 months",
      teamSize: "3 developers",
      challenges: [
        "Handling high traffic",
        "Security implementation",
        "Monitoring distributed system"
      ],
      achievements: [
        "Handles 10k+ requests/second",
        "99.99% availability",
        "Reduced latency by 40%"
      ]
    }
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter(p => p.category === activeFilter);

  const openDemo = project => {
    setSelectedProject(project);
    setShowDemo(true);
    document.body.style.overflow = "hidden";
  };

  const closeDemo = () => {
    setShowDemo(false);
    setSelectedProject(null);
    document.body.style.overflow = "auto";
  };

  const getCategoryIcon = category => {
    if (category === "fullstack") return <FaMobile className="category-icon" />;
    if (category === "backend") return <FaServer className="category-icon" />;
    return <FaCode className="category-icon" />;
  };

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <motion.div
          className="projects-content"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="section-header">
            <motion.h2
              className="section-title"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Featured <span className="highlight">Projects</span>
            </motion.h2>
            <p className="section-subtitle">
              Here are some of my recent projects that showcase my skills and expertise in full-stack development
            </p>
          </div>

          {/* Filters */}
          <motion.div
            className="project-filters"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {["all", "fullstack", "backend"].map(filter => (
              <motion.button
                key={filter}
                className={`filter-btn ${activeFilter === filter ? "active" : ""}`}
                onClick={() => setActiveFilter(filter)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="filter-text">
                  {filter === "all" ? "All Projects" :
                    filter === "fullstack" ? "Full Stack" : "Backend"}
                </span>
                <span className="filter-count">
                  ({filter === "all" ? projects.length :
                    projects.filter(p => p.category === filter).length})
                </span>
              </motion.button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <div className="projects-grid">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                className="project-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <div className="project-image-container">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-image"
                    loading="lazy"
                  />
                  <div className="project-overlay">
                    <div className="project-actions">
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="action-btn github"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <FaGithub />
                        <span>Code</span>
                      </motion.a>
                      <motion.a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="action-btn live"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <FaExternalLinkAlt />
                        <span>Live</span>
                      </motion.a>
                      <motion.button
                        onClick={() => openDemo(project)}
                        className="action-btn demo"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <FaPlayCircle />
                        <span>Demo</span>
                      </motion.button>
                    </div>
                  </div>
                  <div className="project-badge">
                    <span className={`status-badge ${project.status.toLowerCase()}`}>
                      {project.status}
                    </span>
                  </div>
                </div>

                <div className="project-content">
                  <div className="project-header">
                    <div className="project-title-wrapper">
                      <h3 className="project-title">{project.title}</h3>
                      <div className="project-category">
                        {getCategoryIcon(project.category)}
                        <span>{project.category}</span>
                      </div>
                    </div>
                    <div className="project-meta">
                      <span className="meta-item">
                        <FaClock /> {project.timeline}
                      </span>
                      <span className="meta-item">
                        <FaUsers /> {project.teamSize}
                      </span>
                    </div>
                  </div>

                  <p className="project-description">{project.description}</p>

                  <div className="project-technologies">
                    <h4>Technologies Used:</h4>
                    <div className="tech-stack">
                      {project.technologies.slice(0, 4).map((tech, i) => (
                        <div key={i} className="tech-item" style={{ '--tech-color': tech.color }}>
                          <span className="tech-icon">{tech.icon}</span>
                          <span className="tech-name">{tech.name}</span>
                        </div>
                      ))}
                      {project.technologies.length > 4 && (
                        <div className="tech-more">
                          +{project.technologies.length - 4} more
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="project-features">
                    <h4>Key Features:</h4>
                    <ul className="features-list">
                      {project.features.slice(0, 3).map((feature, i) => (
                        <li key={i}>
                          <FaStar className="feature-icon" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="project-footer">
                    <motion.button
                      onClick={() => openDemo(project)}
                      className="view-details-btn"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      View Project Details
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="projects-footer"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <p className="footer-text">
              Interested in seeing more? Check out my{" "}
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="github-link">
                GitHub
              </a>{" "}
              for all my projects and contributions.
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Demo Modal */}
      <AnimatePresence>
        {showDemo && selectedProject && (
          <motion.div
            className="demo-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDemo}
          >
            <motion.div
              className="demo-modal"
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              onClick={e => e.stopPropagation()}
            >
              <div className="modal-header">
                <div className="modal-title-section">
                  <h3>{selectedProject.title}</h3>
                  <div className="modal-subtitle">
                    <span className="modal-category">
                      {getCategoryIcon(selectedProject.category)}
                      {selectedProject.category}
                    </span>
                    <span className="modal-status">
                      <FaRocket /> {selectedProject.status}
                    </span>
                    <span className="modal-timeline">
                      <FaClock /> {selectedProject.timeline}
                    </span>
                  </div>
                </div>
                <button className="close-modal" onClick={closeDemo}>
                  ×
                </button>
              </div>

              <div className="modal-content">
                <div className="demo-video-section">
                  <div className="video-container">
                    <iframe
                      src={selectedProject.demoVideo}
                      title={`${selectedProject.title} Demo`}
                      width="100%"
                      height="400"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                  <div className="video-actions">
                    <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="modal-btn github">
                      <FaGithub /> View Source Code
                    </a>
                    <a href={selectedProject.live} target="_blank" rel="noopener noreferrer" className="modal-btn live">
                      <FaExternalLinkAlt /> Open Live Website
                    </a>
                  </div>
                </div>

                <div className="modal-details">
                  <div className="details-section">
                    <h4><FaCode /> Project Description</h4>
                    <p>{selectedProject.description}</p>
                  </div>

                  <div className="details-grid">
                    <div className="details-column">
                      <div className="details-section">
                        <h4><FaBolt /> Key Features</h4>
                        <ul className="features-list-modal">
                          {selectedProject.features.map((feature, i) => (
                            <li key={i}>
                              <FaStar /> {feature}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="details-section">
                        <h4><FaShieldAlt /> Challenges & Solutions</h4>
                        <ul className="challenges-list">
                          {selectedProject.challenges.map((challenge, i) => (
                            <li key={i}>{challenge}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="details-column">
                      <div className="details-section">
                        <h4><FaCloud /> Technology Stack</h4>
                        <div className="tech-stack-modal">
                          {selectedProject.technologies.map((tech, i) => (
                            <div key={i} className="tech-item-modal" style={{ '--tech-color': tech.color }}>
                              <span className="tech-icon">{tech.icon}</span>
                              <span className="tech-name">{tech.name}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="details-section">
                        <h4><FaStar /> Achievements</h4>
                        <ul className="achievements-list">
                          {selectedProject.achievements.map((achievement, i) => (
                            <li key={i}>
                              <FaStar /> {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Projects;