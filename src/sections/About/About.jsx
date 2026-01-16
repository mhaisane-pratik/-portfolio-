import "./About.css";
import { motion } from "framer-motion";
import { FaUser, FaGraduationCap, FaBriefcase, FaAward, FaCode, FaRocket } from "react-icons/fa";

function About() {
  return (
    <div className="about">
      <div className="container">
        <motion.div 
          className="about-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            Get to know more about my journey, skills, and what drives me as a developer
          </p>
          
          <div className="about-grid">
            <motion.div 
              className="about-text"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="about-header">
                <FaUser className="about-icon" />
                <h3>Who I Am</h3>
              </div>
              <p className="about-description">
                Hello! I'm <strong>Pratik Rajendra Mhaisane</strong>, a passionate Full Stack Developer 
                with expertise in creating modern web applications. I love turning complex problems 
                into simple, beautiful, and intuitive designs.
              </p>
              <p className="about-description">
                With over 3 years of experience in web development, I've worked on various projects 
                ranging from small business websites to large-scale enterprise applications. My passion 
                lies in creating efficient, scalable, and user-friendly solutions.
              </p>
              <p className="about-description">
                When I'm not coding, you can find me exploring new technologies, contributing to 
                open-source projects, or sharing my knowledge with the developer community.
              </p>
              
              <div className="about-stats">
                <div className="stat-card">
                  <FaBriefcase className="stat-icon" />
                  <span className="stat-number"></span>
                  <span className="stat-label">Years Experience</span>
                </div>
                <div className="stat-card">
                  <FaRocket className="stat-icon" />
                  <span className="stat-number">5+</span>
                  <span className="stat-label">Projects Completed</span>
                </div>
                <div className="stat-card">
                  <FaCode className="stat-icon" />
                  <span className="stat-number">100%</span>
                  <span className="stat-label">Client Satisfaction</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              className="about-info"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="info-card">
                <h4><FaGraduationCap /> Education</h4>
                <div className="info-item">
                  <h5>Master of Computer Applications (MCA)</h5>
                  <p> Pune University </p>
                  <span className="info-year">2024 - 2026</span>
                </div>
                <div className="info-item">
                  <h5>Full Stack Development</h5>
                  <p>Coding Bootcamp Certification</p>
                  <span className="info-year">2025</span>
                </div>
              </div>
              
              <div className="info-card">
                <h4><FaBriefcase /> Experience</h4>
                <div className="info-item">
                  <h5>Full Stack Developer</h5>
                  <p>Verzat Technology</p>
                  <span className="info-year">2025- Present</span>
                </div>
                <div className="info-item">
                  <h5>BackEnd Developer</h5>
                  <p>NexaNovaProteck</p>
                  <span className="info-year">2024-2025</span>
                </div>
              </div>
              
              <div className="info-card">
                <h4><FaAward /> Certifications</h4>
                <ul className="cert-list">
                  <li>AWS Certified Developer</li>
                  <li>React Professional Certification</li>
                  <li>Node.js Certified Developer</li>
                  <li>MongoDB Database Professional</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default About;