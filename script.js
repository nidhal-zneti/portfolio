const projects = [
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
    link: "https://github.com/lyynda1/ConsultingCenter"
  },
  {
    title: "Universelle Ariana",
    type: "Accessible Web",
    year: "2025",
    description: "An accessibility-focused website designed and delivered with a team during a 47-hour hackathon.",
    skills: ["Web", "Accessibility", "Teamwork"],
    link: "https://github.com/scrup/EspritMaratech2026-miaza"
  },
  {
    title: "Piece of Peace",
    type: "2D Game",
    year: "2024",
    description: "A complete 2D game built in C with SDL, including gameplay systems, user stories, and a full playable experience.",
    skills: ["C", "SDL", "Game Logic"],
    link: "https://github.com/nidhal-zneti/piece-of-peace"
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
  { title: "Web development", items: ["HTML", "CSS", "JavaScript", "PHP", "Symfony", "MySQL"] },
  { title: "Software & embedded", items: ["Java", "JavaFX", "C++", "C", "Qt", "Arduino", "SDL"] },
  { title: "Infrastructure & tools", items: ["Linux", "GNS3", "Cisco Packet Tracer", "Prometheus", "Git", "Python"] }
];

const projectList = document.querySelector("#project-list");
projectList.innerHTML = projects.map((project, index) => `
  <article class="project-card">
    <div class="project-number">${String(index + 1).padStart(2, "0")}</div>
    <div class="project-main">
      <div class="project-meta"><span>${project.type}</span><span>${project.year}</span></div>
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <div class="tags">${project.skills.map(skill => `<span>${skill}</span>`).join("")}</div>
    </div>
    ${project.link ? `<a class="project-link" href="${project.link}" target="_blank" rel="noreferrer" aria-label="View ${project.title} on GitHub">↗</a>` : ""}
  </article>
`).join("");

document.querySelector("#skill-groups").innerHTML = skillGroups.map(group => `
  <article class="skill-group">
    <h3>${group.title}</h3>
    <p>${group.items.join(" · ")}</p>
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

const revealItems = document.querySelectorAll(".section-heading, .about-content, .project-card, .skill-group, .contact-content");
revealItems.forEach(item => item.classList.add("reveal"));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.12 });

revealItems.forEach(item => revealObserver.observe(item));
