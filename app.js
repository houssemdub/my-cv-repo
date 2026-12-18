const CV_DATA = {
  en: {
    pdf: "CV_Mohamed_Houssem_Eddine_SAIGHI_2026DEC_EN.pdf",
    ui: {
      "nav.summary": "Summary",
      "nav.skills": "Skills",
      "nav.experience": "Experience",
      "nav.projects": "Projects",
      "nav.certifications": "Certifications",
      "nav.education": "Education",
      "actions.downloadPdf": "Download PDF",
      "actions.print": "Print / Save as PDF",
      "hero.role": "Full-Stack Developer & IT Infrastructure Engineer",
      "hero.location": "Algiers, Algeria",
      "stats.years": "Years in Banking IT",
      "stats.manual": "Manual Work Reduced",
      "stats.deploy": "Faster Deployments",
      "stats.uptime": "Uptime Maintained",
      "sections.summary": "Professional Summary",
      "sections.skills": "Core Skills",
      "sections.experience": "Professional Experience",
      "sections.projects": "Projects",
      "sections.certifications": "Certifications & Training",
      "sections.education": "Education",
      "sections.languages": "Languages",
      "summary.body":
        "Full-Stack Developer with over 6 years of experience in the banking sector, specializing in the design of enterprise software, intranet portals, and the management of critical web infrastructure (C#/.NET 8, VB.NET, Node.js, PHP, WordPress, Python, Docker, Rocky Linux, Windows Server). Delivered solutions that reduced manual processing by 40%, accelerated deployments by 60%, and maintained 99.5% availability for more than 500 users and 10,000 monthly visitors."
    },
    skills: [
      {
        title: "Languages & Frameworks",
        items: [
          "C#", "VB.NET", ".NET 8 / .NET Framework", "Node.js (Express v5)",
          "PHP", "JavaScript (ES6+)", "Python", "PowerShell", "Bash",
          "HTML5", "CSS3", "Tailwind CSS", "Java", "Spring Boot"
        ]
      },
      {
        title: "Web Development & CMS",
        items: [
          "WordPress", "WooCommerce", "Custom Themes & Plugins",
          "Responsive Design", "RESTful APIs", "OCR (Tesseract.js, PaddleOCR)"
        ]
      },
      {
        title: "DevOps & Infrastructure",
        items: [
          "Docker", "Docker Compose", "Portainer", "CI/CD Pipelines",
          "Infrastructure as Code (IaC)", "Monitoring", "Windows Server 2016/2019",
          "Active Directory", "LDAP", "Rocky Linux", "Ubuntu",
          "Nginx", "Apache", "aaPanel", "WHM/cPanel", "ISPConfig"
        ]
      }
    ],
    experience: [
      {
        role: "IT Infrastructure Engineer & Full-Stack Developer",
        company: "Al Salam Bank Algeria — Dely Ibrahim, Algiers, Algeria",
        period: "March 2020 – Present",
        bullets: [
          "Solely responsible for the administration, maintenance, upgrades, and security of the bank's official website (10,000+ visitors/month), including custom theme and plugin development, maintaining 99.5% availability.",
          "Designed and deployed the Unified Applications Portal, centralizing more than 40 business tools for 500+ employees, with instant search, favorites, categories, and trilingual support (French/Arabic/English).",
          "Developed more than 12 automation tools using VB.NET and C# (.NET 8), reducing manual processing by 40% for over 200 employees.",
          "Containerized applications using Docker, Docker Compose, and Portainer, reducing deployment time by 60% and environment setup time from 4 hours to 15 minutes.",
          "Automated SSL/TLS certificate management for Nginx and Apache, securing more than 15 web applications.",
          "Collaborated with cross-functional teams using Agile methodologies, including sprints, code reviews, and technical documentation."
        ]
      }
    ],
    projects: [
      {
        title: "Enterprise EDMS — Enterprise Document Management System",
        descriptions: [
          "Designed and developed a custom, self-hosted enterprise document management solution featuring a trilingual interface (French, Arabic, English), full-text search, role-based access control (RBAC), and an audit log.",
          "Integrated a hybrid optical character recognition (OCR) pipeline combining Tesseract.js and PaddleOCR for the automatic indexing of scanned documents."
        ],
        tech: ["Node.js", "Express v5", "SQLite", "HTML5", "CSS3", "Tailwind CSS", "Tesseract.js", "PaddleOCR"]
      },
      {
        title: "EvoScrapper — Full-Stack Indexing & P2P Streaming Platform",
        descriptions: [
          "Developed a web application combining an asynchronous API backend with a real-time P2P streaming engine, featuring a custom video player and subtitle synchronization."
        ],
        tech: ["Python", "FastAPI", "Node.js", "JavaScript (ES6+)", "HTML5", "CSS3", "RESTful APIs"]
      },
      {
        title: "Custom WordPress Plugin Suite (CVTech Manager & License Manager Pro)",
        descriptions: [
          "Built complete business-focused plugins, including a bilingual recruitment management system (Arabic/French, with RTL support and CSV export) and a secure software license manager."
        ],
        tech: ["PHP", "WordPress", "MySQL", "JavaScript", "Tailwind CSS", "HTML5", "CSS3"]
      }
    ],
    certifications: [
      { name: "DevOps Training", issuer: "Formini", date: "Dec 2026" },
      { name: "Cybersecurity & Awareness Training", issuer: "KnowBe4", date: "2026" },
      { name: "Docker Fundamentals", issuer: "Formini", date: "Dec 2025" },
      { name: "Java Spring Boot Development", issuer: "IT Comp", date: "Dec 2024" },
      { name: "Banking Techniques Certification", issuer: "ALCODEFI", date: "Nov 2023" },
      { name: "Identity with Windows Server 2016", issuer: "FINOPTECH", date: "Mar 2023" },
      { name: "Networking with Windows Server 2016", issuer: "FINOPTECH", date: "Feb 2023" },
      { name: "Supplier Analysis and Evaluation", issuer: "CCIAF", date: "Jun 2022" },
      { name: "ITIL Foundation V4", issuer: "ADEX", date: "Nov 2021" },
      { name: "Windows 10 Administration", issuer: "ADEX", date: "May 2021" }
    ],
    education: [
      {
        degree: "Higher Technician Certificate (BTS) in IT, Database Specialization",
        school: "ETM Ibn Rochd, Algiers, Algeria",
        meta: "Honors: Very Good | Aug 2016 – Aug 2019"
      },
      {
        degree: "Attestation of College Studies (AEC) in Database Systems Management",
        school: "Cégep de Saint-Félicien, Quebec, Canada (Distance Learning)",
        meta: "GPA: 40.33/50 | Aug 2016 – Aug 2019"
      }
    ],
    languages: [
      { name: "Arabic", level: "Native" },
      { name: "French", level: "Professional proficiency" },
      { name: "English", level: "Professional proficiency" }
    ]
  },
  fr: {
    pdf: "CV_Mohamed_Houssem_Eddine_SAIGHI_2026DEC_FR.pdf",
    ui: {
      "nav.summary": "Profil",
      "nav.skills": "Compétences",
      "nav.experience": "Expérience",
      "nav.projects": "Projets",
      "nav.certifications": "Certifications",
      "nav.education": "Études",
      "actions.downloadPdf": "Télécharger PDF",
      "actions.print": "Imprimer / Enregistrer PDF",
      "hero.role": "Développeur Full-Stack & Ingénieur Infrastructure IT",
      "hero.location": "Alger, Algérie",
      "stats.years": "Ans en IT Bancaire",
      "stats.manual": "Traitement manuel réduit",
      "stats.deploy": "Déploiements accélérés",
      "stats.uptime": "Disponibilité garantie",
      "sections.summary": "Résumé Professionnel",
      "sections.skills": "Compétences Principales",
      "sections.experience": "Expérience Professionnelle",
      "sections.projects": "Projets",
      "sections.certifications": "Certifications & Formations",
      "sections.education": "Études",
      "sections.languages": "Langues",
      "summary.body":
        "Développeur Full-Stack avec plus de 6 ans d'expérience dans le secteur bancaire, spécialisé dans la conception de logiciels d'entreprise, de portails intranet et la gestion d'infrastructures web critiques (C#/.NET 8, VB.NET, Node.js, PHP, WordPress, Python, Docker, Rocky Linux, Windows Server). Réalisation de solutions réduisant le traitement manuel de 40 %, accélérant les déploiements de 60 % et garantissant 99,5 % de disponibilité pour plus de 500 utilisateurs et 10 000 visiteurs mensuels."
    },
    skills: [
      {
        title: "Langages et Frameworks",
        items: [
          "C#", "VB.NET", ".NET 8 / .NET Framework", "Node.js (Express v5)",
          "PHP", "JavaScript (ES6+)", "Python", "PowerShell", "Bash",
          "HTML5", "CSS3", "Tailwind CSS", "Java", "Spring Boot"
        ]
      },
      {
        title: "Développement Web et CMS",
        items: [
          "WordPress", "WooCommerce", "Thèmes & Plugins sur mesure",
          "Intégration Responsive", "APIs RESTful", "OCR (Tesseract.js, PaddleOCR)"
        ]
      },
      {
        title: "DevOps et Infrastructure",
        items: [
          "Docker", "Docker Compose", "Portainer", "Pipelines CI/CD",
          "Infrastructure as Code (IaC)", "Monitoring", "Windows Server 2016/2019",
          "Active Directory", "LDAP", "Rocky Linux", "Ubuntu",
          "Nginx", "Apache", "aaPanel", "WHM/cPanel", "ISPConfig"
        ]
      }
    ],
    experience: [
      {
        role: "Ingénieur Infrastructure IT & Développeur Full-Stack",
        company: "Al Salam Bank Algeria — Dely Ibrahim, Alger, Algérie",
        period: "Mars 2020 – Présent",
        bullets: [
          "Responsable unique de l'administration, de la maintenance, des montées de version et de la sécurité du site officiel de la banque (10 000+ visiteurs/mois), avec développement de thèmes/plugins sur mesure et 99,5 % de disponibilité.",
          "Conception et déploiement du Portail Unifié des Applications centralisant plus de 40 outils métiers pour 500+ collaborateurs (recherche instantanée, favoris, catégories, support trilingue FR/AR/EN).",
          "Développement de plus de 12 outils d'automatisation en VB.NET et C# (.NET 8), réduisant le traitement manuel de 40 % pour plus de 200 employés.",
          "Conteneurisation d'applications via Docker, Docker Compose et Portainer, réduisant le temps de déploiement de 60 % et la configuration des environnements de 4 h à 15 min.",
          "Automatisation des certificats SSL/TLS sous Nginx et Apache, sécurisant plus de 15 applications web.",
          "Collaboration en méthodologie Agile (sprints, revues de code, documentation technique) avec des équipes pluridisciplinaires."
        ]
      }
    ],
    projects: [
      {
        title: "Enterprise EDMS — Gestion Électronique des Documents d'Entreprise",
        descriptions: [
          "Conception et développement d'une solution GED auto-hébergée sur mesure pour les besoins d'entreprise, dotée d'une interface trilingue (Français, Arabe, Anglais), d'une recherche plein texte, d'un contrôle d'accès basé sur les rôles (RBAC) et d'un journal d'audit.",
          "Intégration d'un pipeline hybride de reconnaissance optique de caractères (OCR) combinant Tesseract.js et PaddleOCR pour l'indexation automatique des documents numérisés."
        ],
        tech: ["Node.js", "Express v5", "SQLite", "HTML5", "CSS3", "Tailwind CSS", "Tesseract.js", "PaddleOCR"]
      },
      {
        title: "EvoScrapper — Plateforme Full-Stack d'Indexation & Streaming P2P",
        descriptions: [
          "Développement d'une application web combinant un backend API asynchrone et un moteur de streaming P2P en temps réel avec lecteur vidéo personnalisé et synchronisation de sous-titres."
        ],
        tech: ["Python", "FastAPI", "Node.js", "JavaScript (ES6+)", "HTML5", "CSS3", "APIs RESTful"]
      },
      {
        title: "Suite de Plugins WordPress Sur Mesure (CVTech Manager & License Manager Pro)",
        descriptions: [
          "Création de plugins métiers complets incluant un système de gestion de candidatures bilingue (Arabe/Français avec support RTL et export CSV) et un gestionnaire de licences logicielles sécurisé."
        ],
        tech: ["PHP", "WordPress", "MySQL", "JavaScript", "Tailwind CSS", "HTML5", "CSS3"]
      }
    ],
    certifications: [
      { name: "Formation DevOps", issuer: "Formini", date: "Déc 2026" },
      { name: "Formations Cybersécurité & Sensibilisation", issuer: "KnowBe4", date: "2026" },
      { name: "Docker Fundamentals", issuer: "Formini", date: "Déc 2025" },
      { name: "Java Spring Boot Development", issuer: "IT Comp", date: "Déc 2024" },
      { name: "Banking Techniques Certification", issuer: "ALCODEFI", date: "Nov 2023" },
      { name: "Identity with Windows Server 2016", issuer: "FINOPTECH", date: "Mar 2023" },
      { name: "Networking with Windows Server 2016", issuer: "FINOPTECH", date: "Fév 2023" },
      { name: "Supplier Analysis and Evaluation", issuer: "CCIAF", date: "Juin 2022" },
      { name: "ITIL Foundation V4", issuer: "ADEX", date: "Nov 2021" },
      { name: "Windows 10 Administration", issuer: "ADEX", date: "Mai 2021" }
    ],
    education: [
      {
        degree: "BTS Informatique, Option Base de Données",
        school: "ETM Ibn Rochd, Alger, Algérie",
        meta: "Mention : Très bien | Août 2016 – Août 2019"
      },
      {
        degree: "Attestation d'Études Collégiales (AEC), Gestion de Systèmes de Bases de Données",
        school: "Cégep de Saint-Félicien, Québec, Canada (Formation à distance)",
        meta: "GPA : 40.33/50 | Août 2016 – Août 2019"
      }
    ],
    languages: [
      { name: "Arabe", level: "Langue maternelle" },
      { name: "Français", level: "Compétence professionnelle" },
      { name: "Anglais", level: "Compétence professionnelle" }
    ]
  }
};

function renderCV(lang) {
  const data = CV_DATA[lang] || CV_DATA.en;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (data.ui[key]) el.textContent = data.ui[key];
  });

  const pdfLink = document.getElementById("download-pdf");
  if (pdfLink) pdfLink.setAttribute("href", data.pdf);

  document.getElementById("skills-grid").innerHTML = data.skills
    .map(
      (group) => `
      <div class="skill-card">
        <h3>${group.title}</h3>
        <div class="tag-list">
          ${group.items.map((item) => `<span class="tag">${item}</span>`).join("")}
        </div>
      </div>`
    )
    .join("");

  document.getElementById("experience-list").innerHTML = data.experience
    .map(
      (exp) => `
      <article class="exp-card">
        <div class="exp-header">
          <div>
            <h3 class="exp-role">${exp.role}</h3>
            <div class="exp-company">${exp.company}</div>
          </div>
          <span class="exp-period">${exp.period}</span>
        </div>
        <ul class="exp-bullets">
          ${exp.bullets.map((b) => `<li>${b}</li>`).join("")}
        </ul>
      </article>`
    )
    .join("");

  document.getElementById("projects-grid").innerHTML = data.projects
    .map(
      (proj) => `
      <article class="project-card">
        <div>
          <h3>${proj.title}</h3>
          ${proj.descriptions.map((d) => `<p>${d}</p>`).join("")}
        </div>
        <div class="tag-list">
          ${proj.tech.map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
      </article>`
    )
    .join("");

  document.getElementById("certifications-list").innerHTML = data.certifications
    .map(
      (c) => `
      <li class="cert-item">
        <span><strong>${c.name}</strong> — ${c.issuer}</span>
        <span class="cert-meta">${c.date}</span>
      </li>`
    )
    .join("");

  document.getElementById("education-list").innerHTML = data.education
    .map(
      (edu) => `
      <div class="edu-card">
        <h3>${edu.degree}</h3>
        <p class="edu-meta">${edu.school}</p>
        <p class="edu-meta">${edu.meta}</p>
      </div>`
    )
    .join("");

  document.getElementById("languages-list").innerHTML = data.languages
    .map(
      (l) => `
      <li class="lang-item">
        <strong>${l.name}</strong>
        <span class="cert-meta">${l.level}</span>
      </li>`
    )
    .join("");

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
}

function initTheme() {
  const saved = localStorage.getItem("cv-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = saved || (prefersDark ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", theme);

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("cv-theme", next);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  const savedLang = localStorage.getItem("cv-lang") || "en";
  renderCV(savedLang);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      localStorage.setItem("cv-lang", lang);
      renderCV(lang);
    });
  });
});
