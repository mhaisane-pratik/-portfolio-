import "./Home.css";
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { 
  FaGithub, FaLinkedin, FaTwitter, FaDownload, 
  FaEnvelope, FaChevronDown, FaCode, FaReact, 
  FaJsSquare, FaStar, FaArrowRight, FaServer,
  FaDatabase, FaNodeJs, FaPython, FaAws, FaRocket,
  FaBriefcase, FaBolt, FaHeart
} from "react-icons/fa";
import { 
  SiTypescript, SiNextdotjs, SiTailwindcss, 
  SiMongodb, SiPostgresql, SiGraphql, SiDocker,
  SiKubernetes, SiRedis
} from "react-icons/si";

function Home() {
  const [typedText, setTypedText] = useState("");
  const roles = ["Full Stack Developer", "MERN Stack Specialist", "Cloud Architect", "Problem Solver"];
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const canvasRef = useRef(null);

  // Typewriter effect
  useEffect(() => {
    const timeout = setTimeout(() => {
      const currentRole = roles[roleIndex];
      
      if (!isDeleting && charIndex < currentRole.length) {
        setTypedText(currentRole.substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      } else if (isDeleting && charIndex > 0) {
        setTypedText(currentRole.substring(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      } else if (!isDeleting && charIndex === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setRoleIndex((roleIndex + 1) % roles.length);
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex]);

  // Full screen animated background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 60; // Reduced for better performance

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.5 + 0.5;
        this.speedX = Math.random() * 0.3 - 0.15;
        this.speedY = Math.random() * 0.3 - 0.15;
        this.color = `rgba(${Math.floor(Math.random() * 100 + 155)}, ${Math.floor(Math.random() * 100 + 155)}, 255, 0.2)`;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
      }

      draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Create particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw gradient background
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, 'rgba(245, 247, 250, 0.98)');
      gradient.addColorStop(1, 'rgba(195, 207, 226, 0.98)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      requestAnimationFrame(animate);
    }

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="home-container">
      {/* Full screen animated canvas background */}
      <canvas ref={canvasRef} className="canvas-background" />
      
      {/* Animated floating elements */}
      <div className="floating-elements">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="floating-element"
            animate={{
              y: [0, -20, 0],
              rotate: [0, 180, 360]
            }}
            transition={{
              duration: 15 + i * 2,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{
              left: `${10 + (i * 15)}%`,
              top: `${15 + (i * 12)}%`,
              fontSize: `${20 + i * 3}px`,
              color: `rgba(${100 + i * 25}, ${100 + i * 25}, 255, 0.06)`
            }}
          >
            {i % 2 === 0 ? '< />' : '{ }'}
          </motion.div>
        ))}
      </div>

      {/* Main content */}
      <div className="home-wrapper">
        <motion.div 
          className="home-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          {/* Badge */}
          <motion.div 
            className="badge"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.3 }}
          >
            <FaStar className="badge-icon" />
            <span>Full Stack Developer | Open for Opportunities</span>
          </motion.div>

          {/* Greeting with wave animation */}
          <div className="greeting">
            <motion.h1 
              className="wave-text"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Hi, I'm <span className="name-highlight">Pratik Rajendra Mhaisane</span> 
              <span className="wave-emoji">👋</span>
            </motion.h1>
          </div>

          {/* Typewriter text */}
          <div className="typewriter-container">
            <motion.h2 
              className="typewriter"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              {typedText}
              <span className="cursor">|</span>
            </motion.h2>
          </div>

          {/* Description */}
          <motion.p 
            className="description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            I architect and build complete web applications from frontend to backend. 
            Passionate about creating scalable, efficient, and user-friendly solutions 
            using modern technologies and best practices.
          </motion.p>

          {/* Full Stack Tech Stack */}
          <motion.div 
            className="tech-stack"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <h3>Full Stack Expertise</h3>
            <div className="tech-categories">
              <div className="tech-category">
                <h4>Frontend</h4>
                <div className="tech-icons">
                  <FaReact className="tech-icon" title="React" />
                  <SiNextdotjs className="tech-icon" title="Next.js" />
                  <FaJsSquare className="tech-icon" title="JavaScript" />
                  <SiTypescript className="tech-icon" title="TypeScript" />
                  <SiTailwindcss className="tech-icon" title="Tailwind CSS" />
                </div>
              </div>
              <div className="tech-category">
                <h4>Backend</h4>
                <div className="tech-icons">
                  <FaNodeJs className="tech-icon" title="Node.js" />
                  <FaPython className="tech-icon" title="Python" />
                  <SiGraphql className="tech-icon" title="GraphQL" />
                  <FaServer className="tech-icon" title="REST API" />
                </div>
              </div>
              <div className="tech-category">
                <h4>Database & Cloud</h4>
                <div className="tech-icons">
                  <SiMongodb className="tech-icon" title="MongoDB" />
                  <SiPostgresql className="tech-icon" title="PostgreSQL" />
                  <FaAws className="tech-icon" title="AWS" />
                  <SiDocker className="tech-icon" title="Docker" />
                  <SiKubernetes className="tech-icon" title="Kubernetes" />
                  <SiRedis className="tech-icon" title="Redis" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stats with animation */}
          <motion.div 
            className="stats"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            {[
              { number: "3+", label: "Years Experience", icon: <FaBriefcase /> },
              { number: "100%", label: "Client Satisfaction", icon: <FaHeart /> },
              { number: "24/7", label: "Availability", icon: <FaBolt /> },
              { number: "Fast", label: "Delivery", icon: <FaRocket /> }
            ].map((stat, index) => (
              <motion.div 
                key={index}
                className="stat-item"
                whileHover={{ scale: 1.08, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="stat-icon-wrapper">
                  {stat.icon}
                </div>
                <span className="stat-number">{stat.number}</span>
                <span className="stat-label">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div 
            className="cta-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
          >
            <motion.a 
              href="/resume.pdf" 
              download 
              className="btn primary-btn"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaDownload /> Download Resume
            </motion.a>
            <motion.a 
              href="#contact" 
              className="btn secondary-btn"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaEnvelope /> Contact Me
            </motion.a>
            <motion.a 
              href="#projects" 
              className="btn outline-btn"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              View Projects <FaArrowRight />
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div 
            className="social-links"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.6 }}
          >
            {[
              { icon: <FaGithub />, href: "https://github.com", label: "GitHub" },
              { icon: <FaLinkedin />, href: "https://linkedin.com/in/pratik-mhaisane", label: "LinkedIn" },
              { icon: <FaTwitter />, href: "https://twitter.com", label: "Twitter" }
            ].map((social, index) => (
              <motion.a 
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                whileHover={{ y: -8, scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                aria-label={social.label}
              >
                {social.icon}
                <span className="social-tooltip">{social.label}</span>
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator with animation */}
        <motion.div 
          className="scroll-indicator"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, delay: 2 }}
        >
          <FaChevronDown className="scroll-icon" />
          <span>Explore My Work</span>
        </motion.div>
      </div>
    </div>
  );
}

export default Home;