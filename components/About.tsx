
import Image from "next/image";
import Link from "next/link";
import {
  FiMonitor,
  FiZap,
  FiHeart,
  FiArrowRight,
} from "react-icons/fi";

import "@/styles/about.css";

const highlights = [
  {
    icon: <FiMonitor />,
    title: "Full Stack Developer",
    description: "React, Next.js, Node.js",
  },
  {
    icon: <FiZap />,
    title: "Problem Solver",
    description: "Turn ideas into solutions",
  },
  {
    icon: <FiHeart />,
    title: "Continuous Learner",
    description: "Always leveling up",
  },
];

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-card">
        {/* WORKSPACE IMAGE */}
        <div className="about-image">
          <Image
            src="/images/about-workspace.jpeg"
            alt="Creative developer workspace with laptop and coffee"
            fill
            sizes="(max-width: 800px) 100vw, 35vw"
            className="about-workspace-image"
          />

          <div className="about-image-overlay" />

          <div className="about-image-decoration">
            <span>✦</span>
            <span>⌁</span>
          </div>
        </div>

        {/* ABOUT CONTENT */}
        <div className="about-content">
          <div className="section-eyebrow">
            About Me
            <span />
          </div>

          <h2>
            A curious mind
            <br />
            with a passion for <span>tech.</span>
          </h2>

          <div className="about-description">
            <p>
              I'm Sonia Jamabo, a Software Developer from
              Port Harcourt, Nigeria. I love building digital
              solutions, solving complex problems and learning
              new things.
            </p>

            <p>
              When I'm not coding, you'll find me reading,
              working out or chasing bigger dreams.
            </p>
          </div>

          {/* <Link href="#contact" className="about-know-more">
            Know More
            <FiArrowRight size={16} />
          </Link> */}
        </div>

        {/* DEVELOPER HIGHLIGHTS */}
        <div className="about-highlights">
          {highlights.map((item) => (
            <div className="about-highlight" key={item.title}>
              <div className="about-highlight-icon">
                {item.icon}
              </div>

              <div className="about-highlight-text">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
