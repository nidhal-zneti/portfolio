const documentationUrl = "Documentation_Technique_Exhaustive_SOC_SIEM_SIRM_SOAR_VOC_Nidhal_Zneti.pdf";

const experiences = [
  {
    role: "Cloud & Cybersecurity Intern",
    company: "STB Bank - Societe Tunisienne de Banque",
    department: "Cybersecurity Department",
    period: "June 2026 - July 2026",
    location: "Tunis, Tunisia",
    summary: "Progressive setup of a SOC/SIEM environment with Wazuh, incident detection, and development of an automation engine for vulnerability management and prioritization.",
    highlights: [
      "Deployed a segmented SOC lab with pfSense, Wazuh, Suricata, Ubuntu/DVWA, and Kali Linux.",
      "Developed a Python/SQLite VOC engine to prioritize vulnerabilities and calculate SLA targets.",
      "Automated follow-up with Jira, Telegram, n8n, and Grafana."
    ]
  }
];

const projects = [
  {
    title: "SOC / SIEM & Vulnerability Orchestration Platform",
    type: "Internship Project - Cloud & Cybersecurity",
    year: "2026",
    description: "Deployed a SOC with Wazuh and automated vulnerability management with Python, Jira, Telegram, n8n, and Grafana.",
    results: [
      "1,798 vulnerabilities collected",
      "Automatic P1-P4 prioritization",
      "Pipeline optimized from ~1h23 to ~4.9s"
    ],
    skills: ["Wazuh", "Python", "SQLite", "Jira", "n8n", "Grafana"],
    link: documentationUrl,
    linkLabel: "View technical documentation"
  },
  {
    title: "SmartVax",
    type: "Desktop + Embedded",
    year: "2025",
    description: "A vaccination management system connecting a C++ and Qt desktop interface with Arduino, a robotic arm, and fingerprint authentication.",
    skills: ["C++", "Qt", "Arduino", "Robotics"]
  },
  {
    title: "Advisora",
    type: "Web + Desktop",
    year: "2026",
    description: "Consulting platform combining web integration, a JavaFX desktop application, and AI-assisted functionality.",
    skills: ["Symfony", "Java", "JavaFX", "AI"],
    link: "https://github.com/lyynda1/ConsultingCenter",
    linkLabel: "View Advisora on GitHub"
  },
  {
    title: "Universelle Ariana",
    type: "Accessible Web",
    year: "2025",
    description: "An accessibility-focused website designed and delivered with a team during a 47-hour hackathon.",
    skills: ["Web", "Accessibility", "Teamwork"],
    link: "https://github.com/scrup/EspritMaratech2026-miaza",
    linkLabel: "View Universelle Ariana on GitHub"
  },
  {
    title: "Piece of Peace",
    type: "2D Game",
    year: "2024",
    description: "A complete 2D game built in C with SDL, including gameplay systems, user stories, and a full playable experience.",
    skills: ["C", "SDL", "Game Logic"],
    link: "https://github.com/nidhal-zneti/piece-of-peace",
    linkLabel: "View Piece of Peace on GitHub"
  },
  {
    title: "TechnoSarl",
    type: "Network Infrastructure",
    year: "2025",
    description: "A network services environment built with GNS3 and Ubuntu, including FTP services and Prometheus monitoring.",
    skills: ["GNS3", "Linux", "Prometheus", "FTP"]
  },
  {
    title: "Eatha",
    type: "Mobile + AI",
    year: "2025",
    description: "A product-focused mobile application created with FlutterFlow and integrated AI functionality.",
    skills: ["FlutterFlow", "Mobile", "AI"]
  }
];

const skillGroups = [
  {
    title: "Cybersecurity / SOC",
    items: [
      "SOC / SIEM",
      "Wazuh SIEM/XDR",
      "Suricata IDS",
      "pfSense",
      "Vulnerability Management",
      "Network Security",
      "Incident Detection",
      "Security Monitoring",
      "File Integrity Monitoring",
      "Active Response"
    ]
  },
  {
    title: "Cloud / Infrastructure",
    items: ["Linux", "VMware", "Docker", "Network Segmentation", "SSH", "Bash", "GNS3", "Cisco Packet Tracer"]
  },
  {
    title: "Automation / DevSecOps",
    items: ["Python", "n8n", "REST APIs", "Workflow Automation", "Git"]
  },
  {
    title: "Monitoring / Data",
    items: ["Grafana", "SQLite", "MySQL", "Prometheus"]
  },
  {
    title: "Security Operations Integrations",
    items: ["Jira", "Telegram", "TheHive", "Cortex"]
  },
  {
    title: "Development",
    items: ["HTML", "CSS", "JavaScript", "PHP", "Symfony", "Java", "JavaFX", "C++", "C", "Qt", "Arduino", "SDL", "FlutterFlow"]
  }
];

const experienceList = document.querySelector("#experience-list");
experienceList.innerHTML = experiences.map(experience => `
  <article class="experience-card">
    <div class="experience-meta">
      <span>${experience.period}</span>
      <span>${experience.location}</span>
    </div>
    <div class="experience-main">
      <p class="experience-kicker">${experience.department}</p>
      <h3>${experience.role}</h3>
      <p class="experience-company">${experience.company}</p>
      <p class="experience-summary">${experience.summary}</p>
      <ul class="experience-highlights">
        ${experience.highlights.map(highlight => `<li>${highlight}</li>`).join("")}
      </ul>
    </div>
  </article>
`).join("");

const projectList = document.querySelector("#project-list");
projectList.innerHTML = projects.map((project, index) => {
  const projectContent = `
    <div class="project-number">${String(index + 1).padStart(2, "0")}</div>
    <div class="project-main">
      <div class="project-meta"><span>${project.type}</span><span>${project.year}</span></div>
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      ${project.results ? `<div class="project-results">${project.results.map(result => `<span>${result}</span>`).join("")}</div>` : ""}
      <div class="tags">${project.skills.map(skill => `<span>${skill}</span>`).join("")}</div>
    </div>
    ${project.link ? `<span class="project-link" aria-hidden="true">&#8599;</span>` : ""}
  `;

  if (!project.link) {
    return `<article class="project-card">${projectContent}</article>`;
  }

  return `
    <a class="project-card" href="${project.link}" target="_blank" rel="noreferrer" aria-label="${project.linkLabel || `View ${project.title}`}">
      ${projectContent}
    </a>
  `;
}).join("");

document.querySelector("#skill-groups").innerHTML = skillGroups.map(group => `
  <article class="skill-group">
    <h3>${group.title}</h3>
    <p>${group.items.join(" &middot; ")}</p>
  </article>
`).join("");

document.querySelector("#year").textContent = new Date().getFullYear();

const navLinks = [...document.querySelectorAll("nav a[href^='#']")];
const sections = navLinks.map(link => document.querySelector(link.hash)).filter(Boolean);

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link => link.classList.toggle("active", link.hash === `#${entry.target.id}`));
  });
}, { rootMargin: "-35% 0px -55%", threshold: 0 });

sections.forEach(section => observer.observe(section));

const revealItems = document.querySelectorAll(".section-heading, .about-content, .experience-card, .project-card, .skill-group, .contact-content");
revealItems.forEach(item => item.classList.add("reveal"));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.12 });

revealItems.forEach(item => revealObserver.observe(item));
