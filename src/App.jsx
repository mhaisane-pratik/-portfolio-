import "./App.css";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";

import Home from "./sections/Home/Home";
import About from "./sections/About/About";
import Skills from "./sections/Skills/Skills";
import Projects from "./sections/Projects/Projects";
import Contact from "./sections/Contact/Contact";

function App() {
  return (
    <div className="App">
      {/* Fixed / Sticky Navbar */}
      <Navbar />

      {/* Main content */}
      <main>
        {/* Home Section */}
        <section id="home" className="section home-section">
          <Home />
        </section>

        {/* About Section */}
        <section id="about" className="section page about-section">
          <About />
        </section>

        {/* Skills Section */}
        <section id="skills" className="section page skills-section">
          <Skills />
        </section>

        {/* Projects Section */}
        <section id="projects" className="section page projects-section">
          <Projects />
        </section>

        {/* Contact Section */}
        <section id="contact" className="section page contact-section">
          <Contact />
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
