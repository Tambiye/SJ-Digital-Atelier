
"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  FiArrowUpRight,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

const projects = [
  {
    number: "01",
    name: "PoliPeek",
    category: "Civic Technology",
    description:
      "A platform helping Nigerians explore political candidates, compare their records and make informed decisions.",
    image: "/images/polipeek.jpeg",
    technologies: ["Next.js", "TypeScript", "CSS"],
    link: "https://polipeek.com.ng/",
  },
  {
    number: "02",
    name: "Everhold",
    category: "Wedding Website",
    description:
      "A thoughtfully designed digital space for celebrating love, preserving memories and sharing special moments.",
    image: "/images/everhold.png",
    technologies: ["Next.js", "React", "CSS"],
    link: "https://the-everhold-wedding.vercel.app/",
  },
  {
    number: "03",
    name: "Don Drive",
    category: "Business Website",
    description:
      "A modern digital presence designed to introduce a driving school and make its services accessible.",
    image: "/images/don-drive.png",
    technologies: ["React", "CSS", "JavaScript"],
    link: "https://dondrive-driving-school.vercel.app/",
  },
  {
    number: "04",
    name: "Ms Dee",
    category: "Web Development",
    description:
      "A digital project focused on presenting a brand through a clean and engaging web experience.",
    image: "/images/ms-dee.png",
    technologies: ["React", "CSS", "JavaScript"],
    link: "https://read-with-ms-dee.vercel.app/",
  },
  {
    number: "05",
    name: "Scrapify Birthday",
    category: "Creative Web Project",
    description:
      "A creative birthday experience built to make a special celebration feel memorable and personal.",
    image: "/images/scrapify-birthday.png",
    technologies: ["React", "CSS", "JavaScript"],
    link: "https://lucia-birthday-site.vercel.app/",
  },
  {
    number: "06",
    name: "Playcia",
    category: "Web Application",
    description:
      "An interactive digital experience designed to make online engagement more accessible and enjoyable.",
    image: "/images/playcia.png",
    technologies: ["Next.js", "React", "CSS"],
    link: "https://play.xnyder.com/",
  },
  {
    number: "07",
    name: "Asterixx",
    category: "Web Development",
    description:
      "A web project focused on delivering a polished digital experience through thoughtful design and development.",
    image: "/images/asterixx.png",
    technologies: ["React", "JavaScript", "CSS"],
    link: "https://asterixx.netlify.app/",
  },
  {
    number: "08",
    name: "Joanah Gigi Portfolio",
    category: "Portfolio Website",
    description:
      "A personal portfolio website designed to showcase an individual's work, identity and digital presence.",
    image: "/images/joanah-gigi.png",
    technologies: ["React", "JavaScript", "CSS"],
    link: "https://joanah-gigi-portfolio.vercel.app/",
  },
];

export default function Projects() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollProjects = (direction: "left" | "right") => {
    const slider = sliderRef.current;
    if (!slider) return;

    const card = slider.querySelector(".project-card");
    if (!card) return;

    const cardWidth = card.getBoundingClientRect().width;
    const gap = window.innerWidth <= 768 ? 20 : 28;

    slider.scrollBy({
      left: direction === "right" ? cardWidth + gap : -(cardWidth + gap),
      behavior: "smooth",
    });
  };

  const handleScroll = () => {
    const slider = sliderRef.current;
    if (!slider) return;

    const card = slider.querySelector(".project-card");
    if (!card) return;

    const cardWidth = card.getBoundingClientRect().width;
    const gap = window.innerWidth <= 768 ? 20 : 28;

    const index = Math.round(slider.scrollLeft / (cardWidth + gap));

    setActiveIndex(Math.min(index, projects.length - 1));
  };

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <div className="projects-top">
          <div className="projects-heading">
            <span className="section-eyebrow">MY SELECTED WORK</span>

            <h2>
              Things I've <span>Built.</span>
            </h2>

            <p>
              A collection of projects that reflect my creativity,
              curiosity and passion for building meaningful digital
              experiences.
            </p>
          </div>

          <div className="projects-controls">
            <button
              type="button"
              onClick={() => scrollProjects("left")}
              disabled={activeIndex === 0}
              aria-label="Previous project"
            >
              <FiChevronLeft />
            </button>

            <button
              type="button"
              onClick={() => scrollProjects("right")}
              disabled={activeIndex === projects.length - 1}
              aria-label="Next project"
            >
              <FiChevronRight />
            </button>
          </div>
        </div>

        <div
          className="projects-slider"
          ref={sliderRef}
          onScroll={handleScroll}
        >
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-image">
                <Image
                  src={project.image}
                  alt={`${project.name} website screenshot`}
                  fill
                  sizes="(max-width: 768px) 85vw, 600px"
                />

                <span className="project-number">
                  {project.number}
                </span>
              </div>

              <div className="project-content">
                <span className="project-category">
                  {project.category}
                </span>

                <div className="project-title-row">
                  <h3>{project.name}</h3>

                  <Link
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.name} website`}
                    className="project-link"
                  >
                    <FiArrowUpRight />
                  </Link>
                </div>

                <p>{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="projects-slider-footer">
          <div className="projects-progress">
            <span
              style={{
                width: `${((activeIndex + 1) / projects.length) * 100}%`,
              }}
            />
          </div>

          <div className="projects-counter">
            <span>0{activeIndex + 1}</span>
            <span className="counter-divider">/</span>
            <span>0{projects.length}</span>
          </div>

          <span className="projects-swipe-hint">
            <FiChevronLeft />
            Drag or slide to explore
            <FiChevronRight />
          </span>
        </div>
      </div>
    </section>
  );
}
