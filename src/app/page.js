"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/Button";
import { Chip } from "@/components/Chip";
import { ExperienceItem } from "@/components/ExperienceItem";
import { ProcessStep } from "@/components/ProcessStep";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { projectGroups, theme } from "@/utils/theme";

const navItems = [
  { label: "Home", id: "home" },
  { label: "About Me", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Process", id: "process" },
  { label: "Contacts", id: "contacts" },
];

const stats = [
  { value: "1+", label: "Year crafting UX flows" },
  { value: "12", label: "Concepts, systems and sites" },
  { value: "5", label: "Core tools in daily use" },
];

const principles = [
  "Design for clarity before complexity",
  "Build scalable systems that stay consistent across screens",
  "Balance usability, aesthetics, and real-world implementation",
  "Use research and feedback to improve product experiences",
];

const skills = [
  "Design systems",
  "Wireframing",
  "High-fidelity UI",
  "Responsive web design",
  "Prototyping",
  "Interaction design",
  "User Research",
  "Usability Testing",
];

const tools = ["Figma", "Framer", "Wix Studio", "Webflow", "GitHub", "Cursor AI", "Shopify"];

const experience = [
  {
    period: "09/2025 – 02/2026",
    company: "BlackCoders Group Inc.",
    role: "Lead UI/UX & Website Designer",
    summary:
      "Led the design of web and mobile product interfaces, creating structured UX flows and scalable UI systems while collaborating closely with developers and product teams.",
    type: "Full-time",
    highlights: [
      "Designed high-fidelity UI prototypes and wireframes for web and mobile applications using Figma.",
      "Improved navigation and task flow efficiency through UX research and usability testing.",
      "Contributed to building a scalable design system to maintain consistent UI across multiple platforms.",
      "Worked with developers and stakeholders to ensure design feasibility and smooth implementation.",
      "Integrated accessibility and responsive design practices to enhance usability.",
    ],
  },
  {
    period: "10/2024 – 07/2025",
    company: "Cloudwalk Digital Inc",
    role: "UI/UX Designer",
    summary:
      "Designed user-centered digital interfaces and prototypes while collaborating with cross-functional teams to deliver product concepts and improve user engagement.",
    type: "Intern and Part-timer",
    highlights: [
      "Created interactive wireframes and high-fidelity prototypes to communicate product concepts.",
      "Designed web and mobile interfaces that improved engagement and usability.",
      "Conducted UX research and usability testing to identify friction points and optimize task completion.",
      "Collaborated with developers, project managers, and stakeholders to deliver design solutions.",
      "Built reusable design system components for consistent digital experiences.",
    ],
  },
];

const projects = {
  systems: [
    {
      title: "Smart Restroom: A Preventive Maintenance System Using Machine Learning Algorithm",
      role: "UI/UX Designer",
      year: "2023",
      image: "/assets/Smart R.png",
      description:
        "A predictive maintenance platform designed to monitor restroom facilities and identify potential issues before failures occur. The interface focuses on clear data visualization, structured dashboards, and intuitive alerts to help maintenance teams quickly detect problems and respond efficiently.",
      tags: ["Design System", "Machine Learning", "Preventive Maintenance System"],
      accent: "violet",
    },
    {
      title: "Atreus: Mobile Application for Male Mental, Sexual & Reproductive Health",
      role: "UI Designer",
      year: "2024",
      image: "/assets/Atreus.png",
      description:
        "A mobile health platform designed to provide accessible information, self-assessment tools, and support resources for men’s mental, sexual, and reproductive health. The interface emphasizes clarity, privacy, and approachable design to encourage engagement and reduce stigma around sensitive health topics.",
      tags: ["Accessibility", "Healthcare UX", "Wellness"],
      accent: "teal",
    },
    {
      title: "Learning Management System",
      role: "UI Designer",
      year: "2023",
      image: "/assets/LMS.png",
      description:
        "A structured learning platform designed to help educators manage courses, track student progress, and deliver learning materials efficiently. The interface focuses on clear navigation, organized dashboards, and consistent UI components to simplify the teaching and learning experience.",
      tags: ["UI System", "Education System", "EdTech"],
      accent: "gold",
    },
  ],
  websites: [
    {
      title: "CMTHoldings Inc. Website",
      role: "Website Designer & SEO Manager",
      year: "2024",
      image: "/assets/cmth.png",
      description:
        "Designed structured web interfaces that support internal operations and digital services. The work focused on improving navigation clarity, organizing complex information, and creating responsive layouts that help users access key business tools more efficiently.",
      tags: ["Corporate Website", "Responsive Interface", "Business Platform"],
      accent: "violet",
    },
    {
      title: "Gatchalian, Tangalin, & Co.",
      role: "Website Designer & SEO Manager",
      year: "2024",
      image: "/assets/gtc.png",
      description:
        "Created a clean and professional website interface that communicates services clearly while maintaining a strong visual hierarchy. The layout focuses on structured content, intuitive navigation, and responsive design to enhance accessibility for clients and partners.",
      tags: ["Website Design", "Brand Site", "Responsive UI"],
      accent: "teal",
    },
    {
      title: "BlackCoders Group Inc.",
      role: "Website Design & SEO Manager",
      year: "2025",
      image: "/assets/bcgi.png",
      description:
        "Led the design of web and product interfaces, creating structured UX flows and scalable UI components for multiple digital platforms. The work focused on usability, consistent design systems, and responsive layouts that support both product functionality and user engagement.",
      tags: ["Design System", "Interface Design", "Product UX"],
      accent: "gold",
    },
  ],
};

const processSteps = [
  {
    title: "Discover",
    description: "Understand the brand, product goals, and user expectations before moving pixels.",
    points: ["Stakeholder goals", "Audience context", "Reference audit"],
  },
  {
    title: "Define",
    description: "Turn observations into a clear direction, structure, and scope for the experience.",
    points: ["Information architecture", "Core flows", "Success criteria"],
  },
  {
    title: "Design",
    description: "Shape visual systems, responsive layouts, and interactions that feel calm and intuitive.",
    points: ["Wireframes", "UI system", "Responsive composition"],
  },
  {
    title: "Prototype",
    description: "Bring the journey to life with motion, realistic states, and implementation-aware thinking.",
    points: ["Interactive demo", "State testing", "Developer handoff"],
  },
  {
    title: "Refine",
    description: "Polish the final product through iteration, QA, and accessibility-minded adjustments.",
    points: ["Feedback loop", "Design QA", "Final launch support"],
  },
];

const contactLinks = [
  { label: "Behance", href: "https://www.behance.net/charlin_infante" },
  { label: "GitHub", href: "https://github.com/Chenggay19" },
  {
    label: "Figma",
    href: "https://www.figma.com/proto/hEnUNYxP0GwWp5TyoggDWS/Prototype_Portfolio?node-id=5-33840&p=f&t=2uRJUbzJPyuI9fHJ-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=5%3A33840&show-proto-sidebar=1",
  },
];

export default function HomePage() {
  const [activeSection, setActiveSection] = useState("home");
  const [projectGroup, setProjectGroup] = useState("systems");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.id);
    const sectionElements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries.filter((e) => e.isIntersecting);
        if (intersecting.length === 0) return;
        const best = intersecting.sort(
          (a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0),
        )[0];
        setActiveSection(best.target.id);
      },
      {
        rootMargin: "-15% 0px -60% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      },
    );

    sectionElements.forEach((section) => observer.observe(section));

    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      sectionElements.forEach((section) => observer.unobserve(section));
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const currentProjects = useMemo(() => projects[projectGroup], [projectGroup]);

  const handleNavClick = (id) => {
    const section = document.getElementById(id);
    if (!section) {
      return;
    }

    setActiveSection(id);
    setIsMenuOpen(false);
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="page-shell" style={{ "--shadow-glow": theme.shadows.glowPrimary }}>
      <div className="page-shell__backdrop" />

      <header className={`site-header ${isScrolled ? "site-header--scrolled" : ""}`}>
        <button
          type="button"
          className="site-header__brand"
          onClick={() => handleNavClick("home")}
          aria-label="Go to home"
        >
          <div className="site-header__logo">
            <Image src="/assets/Logo.png" alt="Charlin Infante logo" fill sizes="120px" priority />
          </div>
        </button>

        <nav className="site-nav" aria-label="Primary">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`site-nav__item ${activeSection === item.id ? "is-active" : ""}`}
              onClick={() => handleNavClick(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <Button className="site-header__cta" onClick={() => handleNavClick("contacts")}>
          Let&apos;s work together
        </Button>

        <button
          type="button"
          className={`menu-toggle ${isMenuOpen ? "is-open" : ""}`}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((currentValue) => !currentValue)}
        >
          <span />
          <span />
        </button>
      </header>

      <div className={`mobile-menu ${isMenuOpen ? "is-open" : ""}`}>
        <div className="mobile-menu__panel">
          <p className="mobile-menu__eyebrow">Navigate</p>
          <div className="mobile-menu__items">
            {navItems.map((item) => (
              <button key={item.id} type="button" onClick={() => handleNavClick(item.id)}>
                {item.label}
              </button>
            ))}
          </div>
          <Button className="mobile-menu__cta" onClick={() => handleNavClick("contacts")}>
            Let&apos;s work together
          </Button>
        </div>
      </div>

      <main>
        <section className="hero section" id="home">
          <div className="hero__copy">
            <p className="hero__eyebrow">UI/UX & Web Designer</p>
            <h1>Turning complex ideas into intuitive systems and websites</h1>
            <p className="hero__description">
              I design user-centered web and mobile interfaces using research, wireframing, and
              high-fidelity prototyping. My work focuses on building scalable design systems and
              responsive experiences that improve usability, engagement, and product clarity.
            </p>

            <div className="hero__actions">
              <Button onClick={() => handleNavClick("projects")}>View projects</Button>
              <Button
                as="a"
                href="/assets/infante_resume_ui.pdf"
                variant="secondary"
                download="Charlin-Infante-UI-Resume.pdf"
                aria-label="Download Charlin Infante's UI/UX resume as PDF"
              >
                Download CV
              </Button>
            </div>

            <div className="hero__stats">
              {stats.map((stat) => (
                <article className="stat-card" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </article>
              ))}
            </div>
          </div>

          <div className="hero__visual" aria-hidden="true">
            <div className="hero-orb hero-orb--violet" />
            <div className="hero-orb hero-orb--teal" />
            <div className="hero-portrait">
              <div className="hero-portrait__frame">
                <Image
                  src="/assets/portrait.png"
                  alt="Charlin Infante, UI/UX & Website Designer"
                  fill
                  sizes="(min-width: 1100px) 360px, 70vw"
                  priority
                  className="hero-portrait__image"
                />
              </div>
              <div className="hero-portrait__overlay">
                <span className="hero-portrait__name">Charlin Infante</span>
                <span className="hero-portrait__title">UI/UX and Website Designer</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <SectionHeading
            eyebrow="About Me"
            title="Thoughtful interfaces with structure behind the visuals."
            description="I focus on building user-centered products and websites that are intuitive, structured, and scalable through thoughtful UX decisions, strong hierarchy, and consistent design systems."
          />

          <div className="about-grid">
            <div className="panel">
              <p>
                I am a UI/UX and web designer with a background in Computer Engineering Technology,
                graduating Magna Cum Laude from the Technological University of the Philippines. My
                work focuses on designing user-centered web and mobile applications through
                research, wireframing, prototyping, and structured interface systems. I enjoy
                translating complex product requirements into intuitive experiences that are clear,
                scalable, and visually refined.
              </p>
              <p>
                Beyond design execution, I bring leadership and systems thinking into my work. As
                President of the Institute of Computer Engineering Technology Student Association
                (2021–2023), I led initiatives that strengthened collaboration and problem-solving
                among students and teams. My academic thesis, “Smart Restroom: Preventive
                Maintenance System Using Machine Learning Algorithm,” reflects my interest in
                combining technology, data, and user experience to build practical digital
                solutions.
              </p>
              <p>
                Whether designing a product interface or a responsive website, I focus on clarity,
                usability, and thoughtful interaction details. I enjoy collaborating with developers
                and product teams to ensure designs are both visually refined and realistic to
                implement, creating experiences that work seamlessly across devices.
              </p>
            </div>

            <div className="panel panel--stack">
              <div>
                <h3>Principles</h3>
                <ul className="plain-list">
                  {principles.map((principle) => (
                    <li key={principle}>{principle}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3>Skills</h3>
                <div className="chip-list">
                  {skills.map((skill) => (
                    <Chip key={skill}>{skill}</Chip>
                  ))}
                </div>
              </div>

              <div>
                <h3>Tools</h3>
                <div className="chip-list">
                  {tools.map((tool) => (
                    <Chip key={tool} accent="teal">
                      {tool}
                    </Chip>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="experience">
          <SectionHeading
            eyebrow="Experience"
            title="Early-stage experience built around craft, learning, and momentum."
            description="My experience spans designing web and mobile interfaces, collaborating with developers and product teams, and building scalable design systems that improve usability and product clarity."
          />

          <div className="experience-list">
            {experience.map((item) => (
              <ExperienceItem item={item} key={`${item.company}-${item.period}`} />
            ))}
          </div>
        </section>

        <section className="section" id="projects">
          <SectionHeading
            eyebrow="Projects"
            title="Selected work across systems and websites."
            description="These projects demonstrate my approach to UX problem-solving, from building structured product interfaces to designing responsive websites that balance usability, clarity, and visual hierarchy."
          />

          <div className="projects-toolbar" role="tablist" aria-label="Project groups">
            {Object.entries(projectGroups).map(([value, label]) => (
              <button
                key={value}
                type="button"
                role="tab"
                aria-selected={projectGroup === value}
                className={`toggle-pill ${projectGroup === value ? "is-active" : ""}`}
                onClick={() => setProjectGroup(value)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {currentProjects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </section>

        <section className="section" id="process">
          <SectionHeading
            eyebrow="Process"
            title="A clean process from research to polished release."
            description="My workflow keeps the project aligned from early thinking through final refinements, with enough flexibility for iteration and collaboration."
          />

          <div className="process-grid">
            {processSteps.map((step, index) => (
              <ProcessStep key={step.title} index={index} step={step} />
            ))}
          </div>
        </section>

        <section className="section" id="contacts">
          <div className="contact-card">
            <SectionHeading
              eyebrow="Contacts"
              title="Have a project in mind? Let&apos;s build something elegant."
              description="Available for freelance work, collaborative projects, and opportunities where strong UX thinking and polished execution matter."
            />

            <div className="contact-card__actions">
              <Button as="a" href="mailto:charlin.infante06@gmail.com">
                Email me
              </Button>
              <Button
                as="a"
                href="https://www.linkedin.com/in/charlin-infante"
                target="_blank"
                rel="noreferrer"
                variant="secondary"
              >
                Connect on LinkedIn
              </Button>
            </div>

            <div className="contact-links">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>Crafted for 2026 with a minimal dark system, soft depth, and responsive rhythm.</p>
      </footer>
    </div>
  );
}

