import "./Footer.css";
import { FaHeart, FaArrowUp } from "react-icons/fa";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-top">
            <div className="footer-logo">
              <span className="logo-text">PRATIK</span>
              <span className="logo-dot">.</span>
            </div>
            
            <p className="footer-description">
              Full Stack Developer crafting digital experiences with modern technologies
            </p>
            
            <div className="footer-social">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
              <a href="mailto:pratik.mhaisane@example.com">Email</a>
            </div>
          </div>
          
          <div className="footer-middle">
            <div className="footer-links">
              <div className="link-group">
                <h4>Quick Links</h4>
                <a href="#home">Home</a>
                <a href="#about">About</a>
                <a href="#skills">Skills</a>
                <a href="#projects">Projects</a>
                <a href="#contact">Contact</a>
              </div>
              
              <div className="link-group">
                <h4>Services</h4>
                <a href="#projects">Web Development</a>
                <a href="#projects">Full Stack Solutions</a>
                <a href="#projects">UI/UX Design</a>
                <a href="#projects">API Development</a>
              </div>
              
              <div className="link-group">
                <h4>Contact Info</h4>
                <p>Mumbai, Maharashtra</p>
                <p>pratik.mhaisane@example.com</p>
                <p>+91 98765 43210</p>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p className="copyright">
              © {new Date().getFullYear()} Pratik Mhaisane. All rights reserved.
            </p>
            
            <p className="made-with">
              Made with <FaHeart className="heart-icon" /> by Pratik
            </p>
            
            <button className="scroll-top-btn" onClick={scrollToTop}>
              <FaArrowUp />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;