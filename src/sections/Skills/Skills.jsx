import "./Skills.css";
import { motion } from "framer-motion";
import { FaReact, FaNodeJs, FaJsSquare, FaPython, FaAws, FaDatabase } from "react-icons/fa";
import { SiTypescript, SiNextdotjs, SiTailwindcss, SiMongodb, SiPostgresql, SiGraphql, SiDocker, SiKubernetes } from "react-icons/si";

function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      icon: <FaReact />,
      skills: [
        { name: "React", level: 95, icon: <FaReact /> },
        { name: "Next.js", level: 90, icon: <SiNextdotjs /> },
        { name: "JavaScript", level: 95, icon: <FaJsSquare /> },
        { name: "TypeScript", level: 85, icon: <SiTypescript /> },
        { name: "Tailwind CSS", level: 90, icon: <SiTailwindcss /> },
      ]
    },
    {
      title: "Backend",
      icon: <FaNodeJs />,
      skills: [
        { name: "Node.js", level: 90, icon: <FaNodeJs /> },
        { name: "Python", level: 80, icon: <FaPython /> },
        { name: "GraphQL", level: 85, icon: <SiGraphql /> },
        { name: "REST APIs", level: 95, icon: <FaDatabase /> },
        { name: "Express.js", level: 90, icon: <FaNodeJs /> },
      ]
    },
    {
      title: "Database & Cloud",
      icon: <FaDatabase />,
      skills: [
        { name: "MongoDB", level: 90, icon: <SiMongodb /> },
        { name: "PostgreSQL", level: 85, icon: <SiPostgresql /> },
        { name: "AWS", level: 80, icon: <FaAws /> },
        { name: "Docker", level: 85, icon: <SiDocker /> },
        { name: "Kubernetes", level: 75, icon: <SiKubernetes /> },
      ]
    }
  ];

  return (
    <div className="skills">
      <div className="container">
        <motion.div 
          className="skills-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">My Skills</h2>
          <p className="section-subtitle">
            Technologies and tools I use to bring ideas to life
          </p>
          
          <div className="skills-categories">
            {skillCategories.map((category, catIndex) => (
              <motion.div 
                key={catIndex}
                className="skill-category"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: catIndex * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="category-header">
                  <div className="category-icon">
                    {category.icon}
                  </div>
                  <h3>{category.title}</h3>
                </div>
                
                <div className="skills-list">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div 
                      key={skillIndex}
                      className="skill-item"
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="skill-info">
                        <div className="skill-icon">
                          {skill.icon}
                        </div>
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-level">{skill.level}%</span>
                      </div>
                      
                      <div className="skill-bar">
                        <motion.div 
                          className="skill-progress"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: 0.3 + skillIndex * 0.1 }}
                          viewport={{ once: true }}
                          style={{ background: getProgressColor(skill.level) }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
          
          <motion.div 
            className="additional-skills"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <h3>Additional Skills</h3>
            <div className="skills-tags">
              {[
                "Git & GitHub", "CI/CD", "Agile/Scrum", "UI/UX Design", 
                "Responsive Design", "Performance Optimization", "Testing", 
                "Debugging", "Problem Solving", "Team Leadership"
              ].map((skill, index) => (
                <motion.span 
                  key={index}
                  className="skill-tag"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

function getProgressColor(level) {
  if (level >= 90) return "linear-gradient(135deg, #43e97b, #38f9d7)";
  if (level >= 80) return "linear-gradient(135deg, #4facfe, #00f2fe)";
  return "linear-gradient(135deg, #667eea, #764ba2)";
}

export default Skills;