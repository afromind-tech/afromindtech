import { useState } from "react";

import {
  ExternalLink,
} from "lucide-react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Contact from "./components/Contact";
import FeatureCards from "./components/FeatureCards";
import PromoAds from "./components/PromoAds";
import Ecosystem from "./components/Ecosystem";

import "./App.css";


/* ========================================
   SERVICES
   ======================================== */

const services = [
  {
    title: "Website Development",
    description:
      "Modern, responsive websites designed to help businesses build credibility and attract more customers.",
    features: [
      "Business websites",
      "Portfolio websites",
      "Landing pages",
      "Responsive design",
    ],
  },
  {
    title: "SaaS Platforms",
    description:
      "Scalable software platforms that solve real business problems and automate everyday processes.",
    features: [
      "Custom dashboards",
      "Business systems",
      "Booking platforms",
      "Cloud applications",
    ],
  },
  {
    title: "Mobile Applications",
    description:
      "Powerful mobile experiences built around your customers and business requirements.",
    features: [
      "Android applications",
      "Cross-platform apps",
      "API integration",
      "Modern UI",
    ],
  },
  {
    title: "Machine Learning",
    description:
      "Data-driven machine learning solutions that turn business data into useful predictions and insights.",
    features: [
      "Predictive models",
      "Data analysis",
      "Classification",
      "Forecasting",
    ],
  },
  {
    title: "AI Agents",
    description:
      "Intelligent AI systems that can automate tasks, communicate with customers and assist your team.",
    features: [
      "AI assistants",
      "Business automation",
      "RAG systems",
      "Intelligent workflows",
    ],
  },
  {
    title: "AI Automation",
    description:
      "Connect your tools and processes with intelligent automation that saves time and reduces repetitive work.",
    features: [
      "Workflow automation",
      "API integrations",
      "WhatsApp automation",
      "Business processes",
    ],
  },
];


/* ========================================
   PORTFOLIO PROJECTS
   ======================================== */

const portfolioProjects = [
  {
    title: "HushRoom",
    category: "Websites",
    description:
      "An independent communication platform built around digital spaces and conversations.",
    tags: ["Web Application", "Communication", "Independent Product"],
    image: "/images/portfolio/hushroom.png",
    url: "https://hush-room-one.vercel.app/",
  },

  {
    title: "LifeLedger SA",
    category: "SaaS",
    description:
      "A digital life management platform designed to help users organize important personal information and digital records.",
    tags: ["React", "JavaScript", "SaaS"],
    image: "/images/portfolio/lifeledger.png",
    url: "https://lifeledgersa.vercel.app/",
  },
  {
    title: "ResHub",
    category: "SaaS",
    description:
      "A student accommodation platform designed to help students discover, compare and connect with accommodation options.",
    tags: ["React", "Flask", "SQL"],
    image: "/images/portfolio/reshub.png",
    url: "https://reshub-101.vercel.app/",
  },
  {
    title: "E-CycleSA",
    category: "Websites",
    description:
      "A South African electronics recycling platform designed to make responsible electronic waste disposal easier.",
    tags: ["React", "JavaScript", "Vercel"],
    image: "/images/portfolio/e-cyclesa.png",
    url: "https://e-cyclesa.vercel.app/",
  },
  {
    title: "Kiddies Clouds",
    category: "Websites",
    description:
      "A modern early-childhood education website created to showcase a preschool environment, activities and visual content.",
    tags: ["React", "JavaScript", "Responsive UI"],
    image: "/images/portfolio/kiddies-clouds.png",
    url: "https://kiddies-clouds.vercel.app/",
  },
  {
    title: "Portfolio Website",
    category: "Websites",
    description:
      "A professional portfolio website designed to present personal branding, skills, projects and digital work.",
    tags: ["React", "JavaScript", "Responsive UI"],
    image: "/images/portfolio/portfolio-website.png",
    url: "https://portfolio-website-livid-two.vercel.app/",
  },
  {
    title: "Sello Kgole Portfolio",
    category: "Websites",
    description:
      "A personal technology portfolio showcasing software development, data science, AI and digital projects.",
    tags: ["React", "JavaScript", "Portfolio"],
    image: "/images/portfolio/sello-portfolio.png",
    url: "https://sello-kgole-portfolio.vercel.app/",
  },
  {
    title: "RJL Portfolio",
    category: "Websites",
    description:
      "A professional portfolio website built to present an individual's work, experience and personal brand online.",
    tags: ["React", "JavaScript", "Web Design"],
    image: "/images/portfolio/rjl-portfolio.png",
    url: "https://rjl-portfolio.vercel.app/",
  },
  {
    title: "Lerato Portfolio",
    category: "Websites",
    description:
      "A modern personal portfolio website focused on presenting professional identity, work and online presence.",
    tags: ["React", "JavaScript", "Responsive UI"],
    image: "/images/portfolio/lerato-portfolio.png",
    url: "https://lerato-portfolio.vercel.app/",
  },
  {
    title: "Charity Portfolio",
    category: "Websites",
    description:
      "A website created to present a charity organisation and communicate its work, purpose and online presence.",
    tags: ["React", "JavaScript", "Web Design"],
    image: "/images/portfolio/charity-portfolio.png",
    url: "https://charity-portfolio-three.vercel.app/",
  },
  {
    title: "Phishing Detector",
    category: "AI & ML",
    description:
      "A machine-learning cybersecurity project designed to identify potentially malicious phishing activity.",
    tags: ["Python", "Machine Learning", "Cybersecurity"],
    image: "/images/portfolio/phishing-detector.png",
    url: "https://phishing-detector-kgole.vercel.app/",
  },
  {
    title: "Perfume Store",
    category: "E-Commerce",
    description:
      "A modern online perfume storefront designed to present products and create a polished shopping experience.",
    tags: ["React", "JavaScript", "E-Commerce"],
    image: "/images/portfolio/perfume-store.png",
    url: "https://perfume-store-sage.vercel.app/",
  },
  {
    title: "Richfield Connect",
    category: "SaaS",
    description:
      "A student-focused digital platform designed to connect users and provide a central online experience.",
    tags: ["React", "JavaScript", "Platform"],
    image: "/images/portfolio/richfield-connect.png",
    url: "https://richfield-connect-teal.vercel.app/",
  },
];


/* ========================================
   HOME PAGE
   ======================================== */

function Home({ setPage }) {
  const scrollToContact = () => {
    const contact = document.getElementById("contact");

    if (contact) {
      contact.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <main className="page">

      {/* ==================================
          HERO
          ================================== */}

      <section className="hero-section">

        {/* COMPANY LOGO */}

        <div className="logo-circle">
          <img
            src="/images/afromind-logo.jpeg"
            alt="Afromind Tech logo"
            className="logo-image"
          />
        </div>


        {/* HERO TITLE */}

        <h1 className="hero-title">
          Afromind Tech
        </h1>


        {/* TAGLINE */}

        <p className="hero-tagline">
          Intelligence Built in Africa. For the World.
        </p>


        {/* DESCRIPTION */}

        <p className="hero-description">
          We build custom websites, SaaS platforms, mobile applications,
          machine learning systems, AI agents and automation solutions
          for startups, professionals and businesses.
        </p>


        {/* CTA BUTTONS */}

        <div className="cta-buttons">

          <button
            className="primary-button"
            onClick={scrollToContact}
          >
            Get Started
          </button>


          <button
            className="secondary-button"
            onClick={() => setPage("portfolio")}
          >
            View Our Work
          </button>

        </div>


        {/* ==================================
            ADVERTISEMENT CARDS
            ================================== */}

        <PromoAds />

      </section>


      {/* ==================================
          SERVICES
          ================================== */}

      <section className="section">

        <h2 className="section-title">
          What We Build
        </h2>

        <FeatureCards items={services} />

      </section>


      {/* ==================================
          CONTACT
          ================================== */}

      <section id="contact">

        <Contact />

      </section>

    </main>
  );
}


/* ========================================
   PORTFOLIO PAGE
   ======================================== */

function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = [
    "All",
    "Websites",
    "SaaS",
    "AI & ML",
    "E-Commerce",
  ];

  const filteredProjects =
    activeFilter === "All"
      ? portfolioProjects
      : portfolioProjects.filter(
          (project) => project.category === activeFilter
        );

  return (
    <main className="page">

      {/* ==================================
          PORTFOLIO HEADER
          ================================== */}

      <section className="page-header">

        <h1 className="page-title">
          Our Work
        </h1>

        <p className="page-subtitle">
          Digital products, intelligent systems and modern
          experiences built by Afromind Tech.
        </p>

      </section>


      {/* ==================================
          PORTFOLIO FILTER
          ================================== */}

      <section className="portfolio-section">

        <div className="portfolio-filter">

          {filters.map((filter) => (
            <button
              key={filter}
              className={
                activeFilter === filter
                  ? "portfolio-filter-button active"
                  : "portfolio-filter-button"
              }
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}

        </div>


        {/* ==================================
            PROJECT GRID
            ================================== */}

        <div className="projects-grid">

          {filteredProjects.map((project) => (

            <article
              className="project-card"
              key={project.title}
            >

              {/* PROJECT IMAGE */}

              <div className="project-image">

                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  className="portfolio-project-image"
                  loading="lazy"
                />

              </div>


              {/* PROJECT CONTENT */}

              <div className="project-content">

                <div className="project-category">
                  {project.category}
                </div>


                <h3 className="project-title">
                  {project.title}
                </h3>


                <p className="project-description">
                  {project.description}
                </p>


                {/* TECHNOLOGIES */}

                <div className="tech">

                  {project.tags.map((tag) => (
                    <span
                      className="tag"
                      key={tag}
                    >
                      {tag}
                    </span>
                  ))}

                </div>


                {/* PROJECT LINK */}

                <a
                  className="project-link"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Project

                  <ExternalLink
                    size={17}
                    strokeWidth={2}
                    aria-hidden="true"
                  />

                </a>

              </div>

            </article>

          ))}

        </div>

      </section>

    </main>
  );
}


/* ========================================
   APP
   ======================================== */

export default function App() {

  const [page, setPage] = useState("home");


  return (
    <>
      <Navbar
        page={page}
        setPage={setPage}
      />


      {page === "home" && (
        <Home setPage={setPage} />
      )}


      {page === "portfolio" && (
        <Portfolio />
      )}

      {page === "ecosystem" && <Ecosystem />}


      {page !== "home" &&
        page !== "portfolio" &&
        page !== "ecosystem" && (
          <main className="page">

            <section className="page-header">

              <h1 className="page-title">

                {page === "websites" &&
                  "Website Development"}

                {page === "saas" &&
                  "SaaS Platforms"}

                {page === "mobile" &&
                  "Mobile Applications"}

                {page === "ml" &&
                  "Machine Learning"}

                {page === "ai-agents" &&
                  "AI Agents"}

              </h1>


              <p className="page-subtitle">
                Afromind Tech builds modern digital solutions
                tailored to your business.
              </p>

            </section>


            <section className="section">

              <FeatureCards
                items={services.filter((service) => {

                  if (page === "websites") {
                    return service.title === "Website Development";
                  }

                  if (page === "saas") {
                    return service.title === "SaaS Platforms";
                  }

                  if (page === "mobile") {
                    return service.title === "Mobile Applications";
                  }

                  if (page === "ml") {
                    return service.title === "Machine Learning";
                  }

                  if (page === "ai-agents") {
                    return service.title === "AI Agents";
                  }

                  return true;

                })}
              />

            </section>


            <section id="contact">

              <Contact />

            </section>

          </main>
        )}


      <Footer />

    </>
  );
}