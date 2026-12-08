"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight, Terminal as TerminalIcon } from "lucide-react";
import Header from "./components/Header";
import Footer from "./components/Footer";

const skillCategories = [
  {
    title: "DevOps & Cloud Infrastructure",
    badge: "Operations",
    skills: [
      "Linux Admin (Ubuntu/Bash)",
      "Docker",
      "AWS labs",
      "Terraform labs",
      "Git & GitHub",
      "CI/CD & Deployment",
      "DNS & SSL",
    ],
  },
  {
    title: "Modern Web & CMS Stack",
    badge: "Production",
    skills: [
      "Next.js & React.js",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "WordPress",
      "HTML5 / CSS3",
      "Responsive Web Design",
    ],
  },
  {
    title: "Backend, DB & Networking",
    badge: "Core Systems",
    skills: [
      "PHP & MySQL",
      "Database Integration",
      "Networking Fundamentals",
      "SSH & Linux Shell",
      "Git & GitHub",
      "Deployment Configuration",
    ],
  },
];

const websiteWork = [
  {
    name: "SILOG Supply Chain Solutions",
    category: "Logistics website",
    contribution: "Website development work",
    url: "https://www.silogscs.com/",
    description:
      "A supply-chain and logistics website presenting land, air, and sea freight services.",
    technologies: [],
  },
  {
    name: "TOVESA",
    category: "International logistics website",
    contribution: "Website development work",
    url: "https://tovesa.com.mx/",
    description:
      "A corporate logistics website presenting international trade and air, land, and maritime services.",
    technologies: [],
  },
  {
    name: "Nepal Exporting IT",
    category: "Corporate website",
    contribution: "Website development",
    url: "https://www.nepalexportingit.com/",
    description:
      "A corporate website for an IT outsourcing company, built with a responsive interface and deployment workflow.",
    technologies: ["Next.js", "React.js", "Tailwind CSS", "Vercel", "DNS", "SSL"],
  },
  {
    name: "Teen Missions International",
    category: "WordPress website",
    contribution: "Website contribution",
    url: "https://teenmissions.org/",
    description:
      "A contribution to an existing WordPress website; presented as collaborative website work, not independent ownership.",
    technologies: ["WordPress", "PHP", "CSS", "JavaScript"],
  },
];

function CommandTerminal() {
  const [command, setCommand] = useState("");
  const [output, setOutput] = useState("Type a command or choose one above.");

  const runCommand = (input) => {
    const normalized = input.trim().toLowerCase();
    setCommand("");

    if (normalized === "help") {
      setOutput("Available commands: skills, work, contact");
      return;
    }

    const destinations = {
      skills: "skills",
      work: "work",
      contact: "contact",
    };

    if (!destinations[normalized]) {
      setOutput(`Command not found: ${normalized || "(empty)"}. Try: skills, work, contact`);
      return;
    }

    setOutput(`Navigating to ${normalized}...`);
    document.getElementById(destinations[normalized])?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="terminal" aria-label="Interactive portfolio terminal">
      <div className="terminal-bar">
        <div className="terminal-lights" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span>trilok@workstation:~</span>
        <TerminalIcon size={13} aria-hidden="true" />
      </div>
      <div className="terminal-body">
        <p className="terminal-greeting">
          <strong>Environment ready.</strong><br />
          Web engineering · Linux · Docker · CI/CD
        </p>
        <ul className="terminal-command-list" aria-label="Available terminal commands">
          {["skills", "work", "contact"].map((item) => (
            <li key={item}>
              <button type="button" onClick={() => runCommand(item)}>
                <span className="terminal-prompt">$</span> {item}
              </button>
            </li>
          ))}
        </ul>
        <p className="terminal-history" role="status">{output}</p>
        <form
          className="terminal-form"
          onSubmit={(event) => {
            event.preventDefault();
            runCommand(command);
          }}
        >
          <label htmlFor="terminal-command">$</label>
          <input
            id="terminal-command"
            autoComplete="off"
            value={command}
            onChange={(event) => setCommand(event.target.value)}
            placeholder="type a command"
            aria-label="Type skills, work, or contact"
          />
        </form>
      </div>
    </div>
  );
}

function PipelineGraphic() {
  return (
    <svg
      className="pipeline-graphic"
      viewBox="0 0 360 118"
      role="img"
      aria-label="Continuous integration pipeline from commit through build and deploy"
    >
      <path className="pipeline-line" d="M42 40H318M42 40v35h276V40" fill="none" />
      <circle className="pipeline-node" cx="42" cy="40" r="7" />
      <circle className="pipeline-node" cx="134" cy="40" r="7" />
      <circle className="pipeline-node" cx="226" cy="40" r="7" />
      <circle className="pipeline-node" cx="318" cy="40" r="7" />
      <circle className="pipeline-pulse" cx="42" cy="40" r="3" />
      <circle className="pipeline-pulse" cx="134" cy="40" r="3" />
      <circle className="pipeline-pulse" cx="226" cy="40" r="3" />
      <circle className="pipeline-pulse" cx="318" cy="40" r="3" />
      <text className="pipeline-label" x="42" y="66" textAnchor="middle">COMMIT</text>
      <text className="pipeline-label" x="134" y="66" textAnchor="middle">BUILD</text>
      <text className="pipeline-label" x="226" y="66" textAnchor="middle">TEST</text>
      <text className="pipeline-label" x="318" y="66" textAnchor="middle">DEPLOY</text>
      <text className="pipeline-label" x="180" y="106" textAnchor="middle">AUTOMATED DELIVERY PIPELINE</text>
    </svg>
  );
}

export default function Portfolio() {
  return (
    <div className="portfolio-shell">
      <Header />

      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-dot" aria-hidden="true" />
            Web engineering · DevOps · Lalitpur, Nepal
          </p>
          <h1 className="hero-title">
            <span className="hero-line-mask"><span className="hero-line">Building Modern</span></span>
            <span className="hero-line-mask"><span className="hero-line"><span className="hero-accent">Web Experiences.</span></span></span>
            <span className="hero-line-mask"><span className="hero-line">Engineering Reliable Solutions.</span></span>
          </h1>
          <p className="hero-description">
            <span className="hero-name">Trilok Neupane</span>
            I’m a Website Developer passionate about modern, responsive, and user-friendly digital experiences. I’m expanding my skills in DevOps and Cloud Engineering through hands-on Linux, Docker, AWS, Terraform, and deployment labs.
          </p>
          <div className="hero-actions">
            <a href="#work" className="button-primary">
              Selected website work <ArrowRight size={14} aria-hidden="true" />
            </a>
            <a href="mailto:neupanetrilok44@gmail.com" className="button-secondary">
              Hire Me <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="hero-terminal-wrap">
          <CommandTerminal />
        </div>
      </section>

      <section className="stats-strip" aria-label="Portfolio at a glance">
        <div className="stat-cell">
          <p className="stat-value">02</p>
          <p className="stat-label">Current website roles</p>
        </div>
        <div className="stat-cell">
          <p className="stat-value">BCA</p>
          <p className="stat-label">Tribhuvan University graduate</p>
        </div>
        <div className="stat-cell">
          <p className="stat-value">Web + Ops</p>
          <p className="stat-label">From interface to deployment</p>
        </div>
      </section>

      <section id="about" className="content-section">
        <div className="section-heading-row">
          <div>
            <p className="section-index">01 // About</p>
            <h2 className="section-title">About Me</h2>
          </div>
        </div>
        <div className="about-grid">
          <p className="about-lead">
            I&apos;m Trilok Neupane, a Bachelor of Computer Applications graduate from Tribhuvan University and a Website Developer currently working with Thrive Digital and Nepal Exporting IT.
          </p>
          <div className="about-copy">
            <p>
              I develop modern websites and responsive interfaces, with an interest in both frontend and backend development. My work combines visual implementation, practical functionality, and dependable deployment.
            </p>
            <p>
              I&apos;m also learning DevOps and Cloud Engineering through hands-on Linux, Docker, AWS, and Terraform labs. I&apos;m interested in building reliable, scalable, and maintainable digital solutions.
            </p>
          </div>
        </div>
      </section>

      <section id="work" className="content-section">
        <div className="section-heading-row">
          <div>
            <p className="section-index">02 // Website Work</p>
            <h2 className="section-title">Selected Website Work</h2>
          </div>
          <p className="section-aside">
            A selection of business websites I&apos;ve worked on, including a clearly identified WordPress contribution.
          </p>
        </div>
        <div className="website-work-grid">
          {websiteWork.map((item, index) => (
            <article className="website-work-card" key={item.name}>
              <div className="website-work-topline">
                <span className="cloud-card-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="website-work-category">{item.category}</span>
              </div>
              <h3>{item.name}</h3>
              <p className="website-work-contribution">{item.contribution}</p>
              <p className="website-work-description">{item.description}</p>
              {item.technologies.length > 0 && (
                <ul className="website-work-tags" aria-label={`${item.name} technologies`}>
                  {item.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              )}
              <a
                className="website-work-link"
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit website <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="content-section">
        <div className="section-heading-row">
          <div>
            <p className="section-index">03 // Capabilities</p>
            <h2 className="section-title">DevOps, Web Engineering &amp; CMS</h2>
          </div>
          <p className="section-aside">A practical toolkit spanning interfaces, infrastructure, and delivery.</p>
        </div>
        <div className="skills-grid">
          {skillCategories.map((group, idx) => (
            <article className="skill-card" key={idx}>
              <div className="skill-card-heading">
                <h3 className="skill-card-title">{group.title}</h3>
                <span className="skill-badge">{group.badge}</span>
              </div>
              <ul className="skill-list">
                {group.skills.map((skill, sIdx) => <li key={`${skill}-${sIdx}`}>{skill}</li>)}
              </ul>
            </article>
          ))}
          <article className="skill-card">
            <p className="graphic-card-title">Delivery / CI-CD</p>
            <PipelineGraphic />
          </article>
          <article className="skill-card">
            <p className="graphic-card-title">Infrastructure / Status</p>
            <div className="server-status">
              <span className="server-pulse" aria-hidden="true">
                <span className="status-dot" />
              </span>
              <div className="server-copy">
                <strong>Systems operational</strong>
                <span>LINUX · DOCKER · CLOUD</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section id="cloud" className="content-section">
        <div className="section-heading-row">
          <div>
            <p className="section-index">04 // DevOps &amp; Cloud</p>
            <h2 className="section-title">Learning reliable systems and deployments</h2>
          </div>
          <p className="section-aside">Hands-on learning alongside practical web development work.</p>
        </div>
        <div className="cloud-grid">
          <article className="cloud-card">
            <span className="cloud-card-index">01</span>
            <h3>Linux &amp; Infrastructure</h3>
            <p>Working with Linux administration, Bash, SSH, networking fundamentals, and system troubleshooting through lab environments.</p>
          </article>
          <article className="cloud-card">
            <span className="cloud-card-index">02</span>
            <h3>Docker &amp; Deployment</h3>
            <p>Learning containerization, deployment workflows, environment configuration, and source-controlled delivery.</p>
          </article>
          <article className="cloud-card">
            <span className="cloud-card-index">03</span>
            <h3>AWS &amp; Terraform Labs</h3>
            <p>Building practical understanding of cloud infrastructure and infrastructure automation through AWS and Terraform labs.</p>
          </article>
        </div>
      </section>

      <section id="experience" className="content-section">
        <div className="section-heading-row">
          <div>
            <p className="section-index">05 // Experience</p>
            <h2 className="section-title">Work Experience</h2>
          </div>
        </div>
        <div className="experience-grid">
          <article className="experience-card">
            <span className="experience-date">
              Sep 15, 2026 – Present • Current Employment
            </span>
            <h3 className="experience-title">Website Developer</h3>
            <p className="experience-org">Thrive Digital</p>
            <ul className="experience-list">
              <li>Developing new websites and modern, responsive interfaces.</li>
              <li>Implementing layouts and website functionality.</li>
              <li>Improving user experience and website performance.</li>
              <li>Collaborating on development tasks.</li>
            </ul>
          </article>

          <article className="experience-card">
            <span className="experience-date">Oct 6, 2026 – Present • Current Employment</span>
            <h3 className="experience-title">Website Developer</h3>
            <p className="experience-org">Nepal Exporting IT</p>
            <ul className="experience-list">
              <li>Developing websites for business and client requirements.</li>
              <li>Creating responsive and user-friendly interfaces.</li>
              <li>Working with modern frontend technologies and website features.</li>
              <li>Supporting deployment and technical configurations where applicable.</li>
            </ul>
          </article>

          <article className="experience-card">
            <span className="experience-date">Education</span>
            <h3 className="experience-title">Bachelor of Computer Applications</h3>
            <p className="experience-org">Tribhuvan University</p>
            <ul className="experience-list">
              <li>Graduated with a Bachelor of Computer Applications degree.</li>
              <li>Continuing practical learning in Linux, Docker, AWS, and Terraform.</li>
            </ul>
          </article>
        </div>
      </section>

      <Footer />
    </div>
  );
}
