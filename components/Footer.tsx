
import Link from "next/link";
import {
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMessageCircle,
} from "react-icons/fi";

const whatsappLink =
  "https://wa.me/2348144173449?text=Hello%20Sonia%2C%20I%27d%20like%20to%20discuss%20a%20project.";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-glow" />

      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link href="#home" className="footer-logo">
              <span className="footer-monogram">SJ</span>
              <span className="footer-logo-name">
                DIGITAL <span>ATELIER</span>
              </span>
            </Link>

            <p className="footer-description">
              Transforming ideas into meaningful digital
              experiences through creativity, technology
              and thoughtful design.
            </p>

            <div className="footer-socials">
              <a
                href="https://github.com/Tambiye"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <FiGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/sonia-tambiye-jamabo/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FiLinkedin />
              </a>

              <a
                href="mailto:soniajamabo@gmail.com"
                aria-label="Email"
              >
                <FiMail />
              </a>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <FiMessageCircle />
              </a>
            </div>
          </div>

          <div className="footer-navigation">
            <h3>Explore</h3>

            <ul>
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-contact">
            <p className="footer-eyebrow">
              HAVE A PROJECT IN MIND?
            </p>

            <h3>
              Let's create
              <span> something great.</span>
            </h3>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-cta"
            >
              Let's Talk
              <FiArrowUpRight size={18} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © 2026 Sonia Jamabo. All rights reserved.
          </p>

          <p className="footer-tagline">
            Designed with intention. Built with passion.
          </p>

          <Link href="#home" className="back-to-top">
            Back to top
            <FiArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
