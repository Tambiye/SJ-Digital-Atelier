
import Link from "next/link";
import Image from "next/image";
import {
  FiGithub,
  FiTwitter,
  FiLinkedin,
  FiMail,
  FiArrowRight,
  FiChevronDown,
} from "react-icons/fi";



export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-background-glow" />

      <div className="hero-container">
        {/* LEFT CONTENT */}
        <div className="hero-content">
          <div className="availability-badge">
            <span className="availability-dot" />
            Available for exciting opportunities
          </div>

          <h1 className="hero-heading">
            Hi, I'm{" "}
            <span className="hero-name">Sonia</span>
            <br />
            I build beautiful
            <br />
            web <span className="hero-highlight">experiences</span>
          </h1>

          <div className="hero-description">
            <p>
              Software Developer. Problem Solver. Lifelong Learner.
            </p>
            <p>
              I turn ideas into fast, scalable and user friendly products.
            </p>
          </div>

          <div className="hero-buttons">
            <Link href="#projects" className="hero-primary-btn">
              View My Work
              <FiArrowRight size={17} />
            </Link>

            <Link href="#about" className="hero-secondary-btn">
              About Me
              <FiChevronDown size={17} />
            </Link>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/Tambiye"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FiGithub />
            </a>

            <a href="#contact" aria-label="Twitter">
              <FiTwitter />
            </a>

            <a href="#contact" aria-label="LinkedIn">
              <FiLinkedin />
            </a>

            <a href="#contact" aria-label="Email">
              <FiMail />
            </a>
          </div>
        </div>

        {/* RIGHT PORTRAIT */}
        <div className="hero-visual">
          <div className="hero-purple-circle hero-circle-one" />
          <div className="hero-purple-circle hero-circle-two" />
          <div className="hero-purple-circle hero-circle-three" />

          <div className="hero-portrait">
            <Image
              src="/images/sonia-portrait.png"
              alt="Sonia Jamabo"
              fill
              priority
              sizes="(max-width: 768px) 85vw, 50vw"
              className="hero-portrait-image"
            />
          </div>

          <div className="hero-sparkle sparkle-one">✧</div>
          <div className="hero-sparkle sparkle-two">✦</div>

          <div className="hero-mantra">
            Code
            <br />
            Create
            <br />
            Innovate
          </div>

          <div className="hero-code-card">
            <div className="code-card-dots">
              <span />
              <span />
              <span />
            </div>

            <pre>
              <code>
                <span className="code-purple">const</span>{" "}
                <span className="code-blue">dream</span> ={"\n"}
                {"  "}
                <span className="code-blue">buildImpact</span>();
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
