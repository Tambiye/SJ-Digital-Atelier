
"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  FiArrowUpRight,
  FiMenu,
  FiX,
} from "react-icons/fi";

const whatsappLink =
  "https://wa.me/2348144173449?text=Hello%20Sonia%2C%20I%27d%20like%20to%20discuss%20a%20project.";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showBg, setShowBg] = useState(false);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  const toggleMenu = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowBg(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeMenu]);

  return (
    <nav
      className={`navbar ${showBg ? "navbar-bg" : ""} ${
        isOpen ? "navbar-menu-open" : ""
      }`}
      aria-label="Main navigation"
    >
      <Link
        href="#home"
        className="logo"
        onClick={closeMenu}
        aria-label="SJ Digital Atelier home"
      >
        <span className="logo-monogram">SJ</span>
        <span className="logo-name">
          DIGITAL <span>ATELIER</span>
        </span>
      </Link>

      <ul className="nav-links">
        {navLinks.map((link, index) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={index === 0 ? "active" : ""}
              onClick={closeMenu}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      <div className="nav-actions">
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="nav-cta"
        >
          <span>Let's Talk</span>
          <FiArrowUpRight size={17} />
        </a>

        <button
          className="hamburger"
          onClick={toggleMenu}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          type="button"
        >
          {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      <button
        type="button"
        className={`mobile-overlay ${isOpen ? "active" : ""}`}
        onClick={closeMenu}
        aria-label="Close navigation menu"
        tabIndex={isOpen ? 0 : -1}
      />

      <div
        id="mobile-navigation"
        className={`mobile-menu ${isOpen ? "active" : ""}`}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <p className="mobile-menu-header">
          Explore SJ Digital Atelier
        </p>

        {navLinks.map((link, index) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={closeMenu}
            style={{ "--i": index } as React.CSSProperties}
            tabIndex={isOpen ? 0 : -1}
          >
            <span>{link.label}</span>
            <FiArrowUpRight size={17} />
          </Link>
        ))}

        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-menu-button"
          tabIndex={isOpen ? 0 : -1}
        >
          Let's Talk
          <FiArrowUpRight size={18} />
        </a>

        <p className="mobile-menu-note">
          Code. Create. Innovate.
        </p>
      </div>
    </nav>
  );
}
