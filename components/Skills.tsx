
import {
  FiCode,
  FiMonitor,
  FiLayers,
  FiGitBranch,
  FiSmartphone,
  FiZap,
} from "react-icons/fi";

const skills = [
  { name: "HTML", category: "Frontend" },
  { name: "CSS", category: "Frontend" },
  { name: "JavaScript", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "Responsive Design", category: "Design" },
  { name: "Git & GitHub", category: "Tools" },
];

const highlights = [
  {
    icon: <FiCode />,
    title: "Frontend Development",
    description: "Building responsive and interactive web experiences.",
  },
  {
    icon: <FiMonitor />,
    title: "UI Development",
    description: "Turning design ideas into clean, functional interfaces.",
  },
  {
    icon: <FiLayers />,
    title: "Problem Solving",
    description: "Finding thoughtful solutions to development challenges.",
  },
  {
    icon: <FiGitBranch />,
    title: "Version Control",
    description: "Managing projects and collaborating with Git and GitHub.",
  },
  {
    icon: <FiSmartphone />,
    title: "Responsive Design",
    description: "Creating experiences that work across different screens.",
  },
  {
    icon: <FiZap />,
    title: "Continuous Learning",
    description: "Exploring new technologies and improving my craft.",
  },
];

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">
        <div className="skills-heading">
          <span className="section-eyebrow">
            WHAT I BRING TO THE TABLE
          </span>

          <h2>
            Skills & <span>Expertise.</span>
          </h2>

          <p>
            The tools, technologies and mindset I bring to every
            project I build.
          </p>
        </div>

        <div className="skills-layout">
          <div className="skills-list">
            <h3>My Toolkit</h3>
            <p>Technologies I work with</p>

            <div className="skills-tags">
              {skills.map((skill) => (
                <span key={skill.name}>{skill.name}</span>
              ))}
            </div>
          </div>

          <div className="skills-highlights">
            {highlights.map((item) => (
              <article className="skill-card" key={item.title}>
                <div className="skill-icon">{item.icon}</div>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="skills-cta">
          <span>HAVE A PROJECT IN MIND?</span>
          <h2>Let's create something meaningful.</h2>

          <a
            href="https://wa.me/2348144173449?text=Hello%20Sonia%2C%20I%27d%20like%20to%20discuss%20a%20project."
            target="_blank"
            rel="noopener noreferrer"
          >
            Let's Talk <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
