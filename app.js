const EMAIL = "houssem1996saighi@gmail.com";

const CV_DATA = {
  en: {
    pdf: "CV_Mohamed_Houssem_Eddine_SAIGHI_2026DEC_EN.pdf",
    ui: {
      "nav.impact": "Impact",
      "nav.experience": "Experience",
      "nav.projects": "Case Studies",
      "nav.skills": "Tech Stack",
      "nav.credentials": "Credentials",
      "nav.contact": "Hire Me",
      "actions.downloadPdf": "Download CV",
      "actions.copyEmail": "Copy Email",
      "actions.viewWork": "Explore Case Studies",
      "hero.badge": "Open to Full-Stack Developer Roles",
      "hero.headline": "I build enterprise software & resilient infrastructure that scale.",
      "hero.sub": "Full-Stack Developer with 6+ years in banking IT. Bridging backend engineering (.NET 8, Node.js, Python, PHP) with production DevOps (Docker, Linux, Nginx, Windows Server).",
      "hero.location": "Ouled Fayet, Algiers, Algeria (Remote / Relocation Ready)",
      "spec.tabTldr": "Recruiter TL;DR",
      "spec.tabStack": "Core Stack",
      "kickers.impact": "01 / PROVEN RESULTS",
      "sections.impact": "Production Impact at Scale",
      "quote.text": "“You don't hand a monkey unlimited tokens to a multimillion-dollar LLM and expect magic. The tool doesn't build the masterpiece—experience does.”",
      "kickers.experience": "02 / CAREER TRACK",
      "sections.experience": "Experience & Ownership",
      "kickers.projects": "03 / SELECTED ENGINEERING",
      "sections.projects": "Featured Systems & Case Studies",
      "projects.intro": "End-to-end systems architected, built, and shipped—from OCR document pipelines to P2P streaming engines and enterprise WordPress suites.",
      "kickers.skills": "04 / CAPABILITIES",
      "sections.skills": "Technical Arsenal",
      "kickers.credentials": "05 / CREDENTIALS",
      "sections.credentials": "Certifications, Education & Languages",
      "sections.certifications": "Certifications & Training",
      "sections.education": "Education",
      "sections.languages": "Languages",
      "kickers.contact": "06 / NEXT STEP",
      "cta.title": "Looking for a Full-Stack Developer who owns the entire lifecycle?",
      "cta.body": "From database design and API architecture to Dockerized CI/CD and production Linux/Windows servers—let's discuss how I can add immediate value to your team.",
      "cta.emailBtn": "Email houssem1996saighi@gmail.com",
      "footer.note": "Built with zero frameworks, deployed on GitHub Pages",
      "toast.copied": "Email copied to clipboard: houssem1996saighi@gmail.com",
      "modal.problem": "Challenge",
      "modal.architecture": "Architecture & Engineering",
      "modal.impact": "Delivered Outcomes",
      "modal.stack": "Technologies Used",
      "case.inspect": "Architecture Deep-Dive →",
      "case.source": "GitHub Repo ↗",
      "oss.title": "Open-Source & Public Engineering",
      "oss.sub": "Selected public repositories on GitHub demonstrating systems, AI/OCR, and full-stack breadth.",
      "oss.viewAll": "All GitHub Repos →",
      "status.military": "Military Service",
      "status.license": "Driver's License",
      "status.passport": "Valid Passport"
    },
    specTabs: {
      tldr: [
        { k: "Experience", v: "6+ years in mission-critical Banking IT", hi: true },
        { k: "Primary Role", v: "Full-Stack Developer" },
        { k: "Availability", v: "Open to Full-Stack roles · Remote / Relocation", hi: true },
        { k: "Status", v: "Military Service ✓ · Driver's License ✓ · Valid Passport ✓" },
        { k: "Scale Served", v: "500+ internal staff · 10,000+ monthly visitors" },
        { k: "Top Wins", v: "-40% manual work · -60% deploy time · 99.5% uptime", hi: true },
        { k: "Languages", v: "Arabic (Native) · French & English (Pro)" }
      ],
      stack: [
        { k: "Backend", v: "C# (.NET 8), VB.NET, Node.js (Express v5), Python (FastAPI), PHP, Java (Spring Boot)", hi: true },
        { k: "Frontend", v: "JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, RTL UI" },
        { k: "CMS & Data", v: "WordPress (Custom Plugins/Themes), WooCommerce, SQLite, MySQL" },
        { k: "DevOps", v: "Docker, Docker Compose, Portainer, CI/CD, IaC, Nginx, Apache", hi: true },
        { k: "Systems", v: "Rocky Linux, Ubuntu, Windows Server 2016/2019, Active Directory, LDAP" }
      ]
    },
    impacts: [
      {
        metric: "4h → 15m",
        label: "Environment Provisioning",
        detail: "Containerized apps with Docker, Compose & Portainer, cutting deployment time by 60%."
      },
      {
        metric: "-40%",
        label: "Manual Operations",
        detail: "Built 12+ automation tools in C# (.NET 8) and VB.NET for 200+ banking employees."
      },
      {
        metric: "40+ Apps",
        label: "Unified Intranet Portal",
        detail: "Centralized tools for 500+ staff with instant search, favorites & FR/AR/EN support."
      },
      {
        metric: "99.5%",
        label: "Production Availability",
        detail: "Solely managing official bank web platform (10k+ visitors/mo) & 15+ SSL-automated apps."
      }
    ],
    experience: {
      role: "Full-Stack Developer & IT Infrastructure Engineer",
      company: "Al Salam Bank Algeria — Dely Ibrahim, Algiers, Algeria",
      period: "March 2020 – Present",
      pillars: [
        {
          tag: "Portal Engineering",
          text: "Designed and deployed the Unified Applications Portal centralizing 40+ business tools for 500+ employees with instant search, favorites, categories, and trilingual support (FR/AR/EN)."
        },
        {
          tag: "Enterprise Automation",
          text: "Engineered 12+ internal automation tools in C# (.NET 8) and VB.NET, reducing manual processing by 40% across 200+ employees."
        },
        {
          tag: "Docker & CI/CD",
          text: "Containerized applications via Docker, Docker Compose, and Portainer—slashing deployment time by 60% and reducing environment setup from 4 hours to 15 minutes."
        },
        {
          tag: "Web & SSL Security",
          text: "Sole owner of the bank's official website (10,000+ monthly visitors, 99.5% uptime) including custom WordPress themes/plugins and automated SSL/TLS across 15+ Nginx & Apache apps."
        }
      ]
    },
    projects: [
      {
        id: "edms",
        type: "ENTERPRISE PLATFORM",
        title: "Enterprise EDMS — Document Management System",
        summary: "Self-hosted, trilingual (FR/AR/EN) document management platform with hybrid OCR indexing, RBAC, and immutable audit trails.",
        flow: ["Scanned Docs", "Tesseract + PaddleOCR", "SQLite FTS", "RBAC & Audit"],
        tech: ["Node.js", "Express v5", "SQLite", "Tailwind CSS", "Tesseract.js", "PaddleOCR"],
        problem: "Organizations needed a self-hosted, multi-language document archive capable of indexing scanned paper files with strict access governance.",
        architecture: [
          "Built a lightweight Express v5 backend backed by SQLite full-text search for zero-dependency deployment.",
          "Engineered a dual-engine OCR pipeline combining Tesseract.js and PaddleOCR to maximize recognition accuracy across French, Arabic, and English scans.",
          "Implemented granular Role-Based Access Control (RBAC) and an action audit log for compliance."
        ],
        outcome: "Delivered an air-gapped-ready enterprise GED/EDMS supporting instant full-text retrieval across scanned and digital documents."
      },
      {
        id: "evoscrapper",
        type: "ASYNC & STREAMING",
        title: "EvoScrapper — Indexing & P2P Streaming Platform",
        repo: "https://github.com/houssemdub/EvoScrapper",
        summary: "High-concurrency media indexing backend paired with a real-time P2P streaming engine, custom video player, and subtitle sync.",
        flow: ["FastAPI Async", "Node.js Bridge", "P2P Engine", "Video + Sub Sync"],
        tech: ["Python", "FastAPI", "Node.js", "JavaScript (ES6+)", "RESTful APIs", "HTML5/CSS3"],
        problem: "Standard media scrapers suffered from blocking I/O and poor playback synchronization when streaming peer-to-peer sources in browser.",
        architecture: [
          "Designed an asynchronous Python/FastAPI indexing service communicating over clean RESTful APIs.",
          "Paired with a Node.js real-time P2P streaming engine feeding a custom HTML5 video player.",
          "Built client-side subtitle parsing and offset synchronization controls in vanilla ES6+."
        ],
        outcome: "Achieved responsive non-blocking indexing and smooth browser playback with synchronized multi-track subtitles."
      },
      {
        id: "wpsuite",
        type: "PRODUCTION PLUGINS",
        title: "WordPress Suite: CVTech Manager & License Pro",
        summary: "Bilingual RTL-ready recruitment ATS plugin with CSV exports alongside a secure software licensing & activation manager.",
        flow: ["WP Hooks / API", "AR/FR RTL UI", "MySQL Schema", "CSV & License Auth"],
        tech: ["PHP", "WordPress", "MySQL", "JavaScript", "Tailwind CSS", "HTML5/CSS3"],
        problem: "Off-the-shelf WordPress plugins lacked native Arabic/French RTL parity for HR workflows and secure on-premise license verification.",
        architecture: [
          "Developed CVTech Manager with custom MySQL tables, bilingual AR/FR templates, full RTL layout mirroring, and one-click CSV candidate export.",
          "Built License Manager Pro with structured key generation, domain/seat validation endpoints, and admin lifecycle controls."
        ],
        outcome: "Streamlined bilingual candidate intake and protected commercial software distributions inside a unified WordPress admin."
      }
    ],
    openSource: [
      {
        name: "EvoScrapper",
        lang: "Python · FastAPI · P2P",
        url: "https://github.com/houssemdub/EvoScrapper",
        desc: "High-performance, fault-tolerant P2P streaming, torrent indexer & real-time subtitle synchronization platform."
      },
      {
        name: "red-scarf-superhuman",
        lang: "TypeScript · Simulation",
        url: "https://github.com/houssemdub/red-scarf-superhuman",
        desc: "2D cellular-automata superhuman sandbox featuring 54 materials, 29 powers, AI clone, 12+ biomes & dynamic wind/sky VFX."
      },
      {
        name: "SpriteFXGen",
        lang: "Python · Graphics Pipeline",
        url: "https://github.com/houssemdub/SpriteFXGen",
        desc: "Local-first sprite, procedural VFX, and texture atlas generation pipeline."
      },
      {
        name: "WinSweep",
        lang: "PowerShell · WPF GUI",
        url: "https://github.com/houssemdub/WinSweep",
        desc: "Browser-safe Windows system, log, cache, and privacy cleaner built with a native PowerShell WPF interface."
      },
      {
        name: "islamic-apis",
        lang: "API Registry · Hub",
        url: "https://github.com/houssemdub/islamic-apis",
        desc: "Comprehensive curated registry and developer hub of authentic Islamic APIs, SDKs, and structured datasets."
      },
      {
        name: "Engineer-Fusion-Skill",
        lang: "JavaScript · AI Tooling",
        url: "https://github.com/houssemdub/Engineer-Fusion-Skill",
        desc: "AI coding agent framework combining TDD/spec discipline, context compression, and STRIDE security auditing."
      }
    ],
    skillFilters: [
      { id: "all", label: "All Capabilities" },
      { id: "backend", label: "Backend & APIs" },
      { id: "web", label: "Frontend & CMS" },
      { id: "data", label: "Databases & AI/OCR" },
      { id: "devops", label: "DevOps & Infra" }
    ],
    skills: [
      {
        category: "backend",
        title: "Backend & API Engineering",
        items: [
          { name: "C# / .NET 8", core: true },
          { name: "Node.js (Express v5)", core: true },
          { name: "Python (FastAPI)", core: true },
          { name: "PHP", core: true },
          { name: "RESTful APIs", core: true },
          { name: "VB.NET", core: false },
          { name: ".NET Framework", core: false },
          { name: "Java / Spring Boot", core: false },
          { name: "PowerShell & Bash", core: false }
        ]
      },
      {
        category: "web",
        title: "Frontend, UI & CMS Engineering",
        items: [
          { name: "JavaScript (ES6+)", core: true },
          { name: "HTML5 / CSS3", core: true },
          { name: "Tailwind CSS", core: true },
          { name: "WordPress Plugins & Themes", core: true },
          { name: "Responsive & RTL UI", core: true },
          { name: "WooCommerce", core: false }
        ]
      },
      {
        category: "data",
        title: "Databases, OCR & App Security",
        items: [
          { name: "SQLite (Full-Text Search)", core: true },
          { name: "MySQL", core: true },
          { name: "Database Schema Design", core: true },
          { name: "Tesseract.js & PaddleOCR", core: true },
          { name: "RBAC & Audit Logging", core: true },
          { name: "SSL/TLS Automation", core: false }
        ]
      },
      {
        category: "devops",
        title: "DevOps, Cloud & Server Ops",
        items: [
          { name: "Docker & Compose", core: true },
          { name: "Portainer", core: true },
          { name: "Nginx & Apache", core: true },
          { name: "CI/CD Pipelines", core: true },
          { name: "Rocky Linux / Ubuntu", core: true },
          { name: "Windows Server 2016/2019", core: false },
          { name: "Active Directory / LDAP", core: false },
          { name: "IaC & Monitoring", core: false },
          { name: "aaPanel / WHM / ISPConfig", core: false }
        ]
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
        degree: "Higher Technician Certificate (BTS) — IT & Databases",
        school: "ETM Ibn Rochd, Algiers, Algeria",
        meta: "Honors: Very Good · Aug 2016 – Aug 2019"
      },
      {
        degree: "AEC — Database Systems Management",
        school: "Cégep de Saint-Félicien, Quebec, Canada (Distance Learning)",
        meta: "GPA: 40.33/50 · Aug 2016 – Aug 2019"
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
      "nav.impact": "Impact",
      "nav.experience": "Expérience",
      "nav.projects": "Projets",
      "nav.skills": "Stack",
      "nav.credentials": "Diplômes",
      "nav.contact": "Me recruter",
      "actions.downloadPdf": "Télécharger CV",
      "actions.copyEmail": "Copier l'email",
      "actions.viewWork": "Voir les Projets",
      "hero.badge": "Ouvert aux postes de Développeur Full-Stack",
      "hero.headline": "Je conçois des logiciels d'entreprise et des infrastructures résilientes.",
      "hero.sub": "Développeur Full-Stack avec 6+ ans dans le secteur bancaire. J'allie génie logiciel (.NET 8, Node.js, Python, PHP) et DevOps de production (Docker, Linux, Nginx, Windows Server).",
      "hero.location": "Ouled Fayet, Alger, Algérie (Télétravail / Mobilité)",
      "spec.tabTldr": "Résumé Recruteur",
      "spec.tabStack": "Stack Principal",
      "kickers.impact": "01 / RÉSULTATS PROUVÉS",
      "sections.impact": "Impact Mesurable en Production",
      "quote.text": "« On ne confie pas des tokens illimités sur un LLM à plusieurs millions de dollars à un singe en espérant un miracle. Ce n’est pas l’outil qui fait le chef-d’œuvre, c’est l’expérience. »",
      "kickers.experience": "02 / PARCOURS",
      "sections.experience": "Expérience & Responsabilités",
      "kickers.projects": "03 / RÉALISATIONS CLÉS",
      "sections.projects": "Systèmes Conçus & Études de Cas",
      "projects.intro": "Systèmes complets architecturés et mis en production — du pipeline OCR documentaire au streaming P2P temps réel et suites WordPress.",
      "kickers.skills": "04 / COMPÉTENCES",
      "sections.skills": "Arsenal Technique",
      "kickers.credentials": "05 / PARCOURS ACADÉMIQUE",
      "sections.credentials": "Certifications, Études & Langues",
      "sections.certifications": "Certifications & Formations",
      "sections.education": "Études",
      "sections.languages": "Langues",
      "kickers.contact": "06 / PROCHAINE ÉTAPE",
      "cta.title": "Vous cherchez un développeur Full-Stack autonome de bout en bout ?",
      "cta.body": "De la modélisation SQL et conception d'APIs jusqu'à la conteneurisation Docker et l'exploitation Linux/Windows — échangeons sur vos besoins.",
      "cta.emailBtn": "Écrire à houssem1996saighi@gmail.com",
      "footer.note": "Conçu sans framework lourd, déployé sur GitHub Pages",
      "toast.copied": "Email copié : houssem1996saighi@gmail.com",
      "modal.problem": "Enjeu",
      "modal.architecture": "Architecture & Choix Techniques",
      "modal.impact": "Résultats Livrés",
      "modal.stack": "Technologies Utilisées",
      "case.inspect": "Détails techniques →",
      "case.source": "Code GitHub ↗",
      "oss.title": "Open-Source & Projets Publics",
      "oss.sub": "Dépôts GitHub sélectionnés illustrant mon expertise systèmes, IA/OCR et Full-Stack.",
      "oss.viewAll": "Tous les dépôts GitHub →",
      "status.military": "Service militaire",
      "status.license": "Permis de conduire",
      "status.passport": "Passeport valide"
    },
    specTabs: {
      tldr: [
        { k: "Expérience", v: "6+ ans en IT Bancaire critique", hi: true },
        { k: "Poste Cible", v: "Développeur Full-Stack" },
        { k: "Disponibilité", v: "Ouvert aux postes Full-Stack · Télétravail / Mobilité", hi: true },
        { k: "Statut", v: "Service militaire ✓ · Permis de conduire ✓ · Passeport valide ✓" },
        { k: "Échelle", v: "500+ collaborateurs · 10 000+ visiteurs/mois" },
        { k: "Impact Clé", v: "-40 % manuel · -60 % déploiement · 99,5 % SLA", hi: true },
        { k: "Langues", v: "Arabe (Natif) · Français & Anglais (Pro)" }
      ],
      stack: [
        { k: "Backend", v: "C# (.NET 8), VB.NET, Node.js (Express v5), Python (FastAPI), PHP, Java (Spring Boot)", hi: true },
        { k: "Frontend", v: "JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Interfaces RTL" },
        { k: "CMS & Data", v: "WordPress (Plugins/Thèmes sur mesure), WooCommerce, SQLite, MySQL" },
        { k: "DevOps", v: "Docker, Docker Compose, Portainer, CI/CD, IaC, Nginx, Apache", hi: true },
        { k: "Systèmes", v: "Rocky Linux, Ubuntu, Windows Server 2016/2019, Active Directory, LDAP" }
      ]
    },
    impacts: [
      {
        metric: "4h → 15m",
        label: "Provisionnement d'Environnement",
        detail: "Conteneurisation via Docker, Compose et Portainer : déploiements accélérés de 60 %."
      },
      {
        metric: "-40 %",
        label: "Traitement Manuel",
        detail: "12+ outils d'automatisation en C# (.NET 8) et VB.NET pour plus de 200 employés."
      },
      {
        metric: "40+ Outils",
        label: "Portail Intranet Unifié",
        detail: "Centralisation pour 500+ collaborateurs avec recherche instantanée, favoris et support FR/AR/EN."
      },
      {
        metric: "99,5 %",
        label: "Disponibilité en Production",
        detail: "Administration du site officiel (10k+ visiteurs/mois) et automatisation SSL sur 15+ apps."
      }
    ],
    experience: {
      role: "Développeur Full-Stack & Ingénieur Infrastructure IT",
      company: "Al Salam Bank Algeria — Dely Ibrahim, Alger, Algérie",
      period: "Mars 2020 – Présent",
      pillars: [
        {
          tag: "Ingénierie Portail",
          text: "Conception et déploiement du Portail Unifié des Applications centralisant plus de 40 outils métiers pour 500+ collaborateurs (recherche instantanée, favoris, catégories, support trilingue FR/AR/EN)."
        },
        {
          tag: "Automatisation Métier",
          text: "Développement de plus de 12 outils d'automatisation en VB.NET et C# (.NET 8), réduisant le traitement manuel de 40 % pour plus de 200 employés."
        },
        {
          tag: "Docker & CI/CD",
          text: "Conteneurisation des applications via Docker, Docker Compose et Portainer, réduisant le temps de déploiement de 60 % et la configuration de 4 h à 15 min."
        },
        {
          tag: "Web & Sécurité SSL",
          text: "Responsable unique du site officiel de la banque (10 000+ visiteurs/mois, 99,5 % de disponibilité), thèmes/plugins sur mesure et automatisation SSL/TLS sur 15+ applications Nginx/Apache."
        }
      ]
    },
    projects: [
      {
        id: "edms",
        type: "PLATEFORME ENTREPRISE",
        title: "Enterprise EDMS — Gestion Électronique des Documents",
        summary: "Solution GED auto-hébergée et trilingue (FR/AR/EN) avec indexation OCR hybride, contrôle d'accès RBAC et journal d'audit.",
        flow: ["Docs Numérisés", "Tesseract + PaddleOCR", "SQLite FTS", "RBAC & Audit"],
        tech: ["Node.js", "Express v5", "SQLite", "Tailwind CSS", "Tesseract.js", "PaddleOCR"],
        problem: "Besoin d'une GED souveraine, auto-hébergée et multilingue capable d'indexer automatiquement des documents scannés avec traçabilité stricte.",
        architecture: [
          "Backend léger sous Node.js / Express v5 couplé à SQLite et recherche plein texte.",
          "Pipeline OCR hybride combinant Tesseract.js et PaddleOCR pour maximiser la précision sur les documents français, arabes et anglais.",
          "Gestion granulaire des rôles (RBAC) et journalisation complète des accès."
        ],
        outcome: "Solution GED prête pour déploiement interne offrant une recherche plein texte instantanée sur archives scannées et numériques."
      },
      {
        id: "evoscrapper",
        type: "ASYNCHRONE & STREAMING",
        title: "EvoScrapper — Indexation & Streaming P2P",
        repo: "https://github.com/houssemdub/EvoScrapper",
        summary: "Backend API asynchrone couplé à un moteur de streaming P2P temps réel avec lecteur vidéo personnalisé et synchronisation de sous-titres.",
        flow: ["FastAPI Async", "Passerelle Node.js", "Moteur P2P", "Lecteur + Sous-titres"],
        tech: ["Python", "FastAPI", "Node.js", "JavaScript (ES6+)", "APIs RESTful", "HTML5/CSS3"],
        problem: "Les indexeurs classiques souffraient d'entrées/sorties bloquantes et d'une mauvaise synchronisation lors du streaming P2P dans le navigateur.",
        architecture: [
          "Service d'indexation asynchrone en Python / FastAPI exposant des APIs RESTful.",
          "Moteur de streaming P2P temps réel en Node.js alimentant un lecteur HTML5 sur mesure.",
          "Synchronisation dynamique des sous-titres côté client en JavaScript ES6+."
        ],
        outcome: "Indexation non-bloquante fluide et lecture navigateur réactive avec pistes de sous-titres synchronisées."
      },
      {
        id: "wpsuite",
        type: "PLUGINS PRODUCTION",
        title: "Suite WordPress : CVTech Manager & License Pro",
        summary: "Plugin de recrutement bilingue AR/FR avec support RTL et export CSV, accompagné d'un gestionnaire sécurisé de licences logicielles.",
        flow: ["Hooks WP / API", "Interface RTL AR/FR", "Schéma MySQL", "Export CSV & Licences"],
        tech: ["PHP", "WordPress", "MySQL", "JavaScript", "Tailwind CSS", "HTML5/CSS3"],
        problem: "Manque de plugins WordPress gérant nativement le bilinguisme Arabe/Français en RTL pour le recrutement et la validation sécurisée de licences.",
        architecture: [
          "CVTech Manager avec tables MySQL dédiées, interface bilingue AR/FR en mode RTL complet et export CSV en un clic.",
          "License Manager Pro avec génération de clés, endpoints de validation et gestion du cycle de vie."
        ],
        outcome: "Processus de candidature bilingue fluidifié et distribution logicielle sécurisée depuis un back-office unifié."
      }
    ],
    openSource: [
      {
        name: "EvoScrapper",
        lang: "Python · FastAPI · P2P",
        url: "https://github.com/houssemdub/EvoScrapper",
        desc: "Plateforme haute performance d'indexation et de streaming P2P tolérante aux pannes avec synchronisation de sous-titres."
      },
      {
        name: "red-scarf-superhuman",
        lang: "TypeScript · Simulation",
        url: "https://github.com/houssemdub/red-scarf-superhuman",
        desc: "Bac à sable 2D par automates cellulaires : 54 matériaux, 29 pouvoirs, clone IA, 12+ biomes et effets météo dynamiques."
      },
      {
        name: "SpriteFXGen",
        lang: "Python · Pipeline Graphique",
        url: "https://github.com/houssemdub/SpriteFXGen",
        desc: "Pipeline local-first de génération de sprites, d'effets VFX procéduraux et d'atlas de textures."
      },
      {
        name: "WinSweep",
        lang: "PowerShell · Interface WPF",
        url: "https://github.com/houssemdub/WinSweep",
        desc: "Utilitaire Windows de nettoyage système, journaux, caches et vie privée avec interface graphique PowerShell WPF."
      },
      {
        name: "islamic-apis",
        lang: "Registre API · Hub",
        url: "https://github.com/houssemdub/islamic-apis",
        desc: "Répertoire curaté et hub développeur d'APIs, SDKs et jeux de données islamiques authentifiés."
      },
      {
        name: "Engineer-Fusion-Skill",
        lang: "JavaScript · Outillage IA",
        url: "https://github.com/houssemdub/Engineer-Fusion-Skill",
        desc: "Framework de compétences pour agents IA combinant TDD/specs, compression de contexte et audit sécurité STRIDE."
      }
    ],
    skillFilters: [
      { id: "all", label: "Tout voir" },
      { id: "backend", label: "Backend & APIs" },
      { id: "web", label: "Frontend & CMS" },
      { id: "data", label: "Bases de données & OCR" },
      { id: "devops", label: "DevOps & Infra" }
    ],
    skills: [
      {
        category: "backend",
        title: "Backend & Conception d'APIs",
        items: [
          { name: "C# / .NET 8", core: true },
          { name: "Node.js (Express v5)", core: true },
          { name: "Python (FastAPI)", core: true },
          { name: "PHP", core: true },
          { name: "APIs RESTful", core: true },
          { name: "VB.NET", core: false },
          { name: ".NET Framework", core: false },
          { name: "Java / Spring Boot", core: false },
          { name: "PowerShell & Bash", core: false }
        ]
      },
      {
        category: "web",
        title: "Frontend, UI & CMS Sur Mesure",
        items: [
          { name: "JavaScript (ES6+)", core: true },
          { name: "HTML5 / CSS3", core: true },
          { name: "Tailwind CSS", core: true },
          { name: "Plugins & Thèmes WordPress", core: true },
          { name: "Interfaces Responsive & RTL", core: true },
          { name: "WooCommerce", core: false }
        ]
      },
      {
        category: "data",
        title: "Bases de Données, OCR & Sécurité",
        items: [
          { name: "SQLite (Recherche Plein Texte)", core: true },
          { name: "MySQL", core: true },
          { name: "Modélisation SQL", core: true },
          { name: "Tesseract.js & PaddleOCR", core: true },
          { name: "RBAC & Journaux d'Audit", core: true },
          { name: "Automatisation SSL/TLS", core: false }
        ]
      },
      {
        category: "devops",
        title: "DevOps, Serveurs & Exploitation",
        items: [
          { name: "Docker & Compose", core: true },
          { name: "Portainer", core: true },
          { name: "Nginx & Apache", core: true },
          { name: "Pipelines CI/CD", core: true },
          { name: "Rocky Linux / Ubuntu", core: true },
          { name: "Windows Server 2016/2019", core: false },
          { name: "Active Directory / LDAP", core: false },
          { name: "IaC & Monitoring", core: false },
          { name: "aaPanel / WHM / ISPConfig", core: false }
        ]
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
        degree: "BTS Informatique — Option Base de Données",
        school: "ETM Ibn Rochd, Alger, Algérie",
        meta: "Mention : Très bien · Août 2016 – Août 2019"
      },
      {
        degree: "AEC — Gestion de Systèmes de Bases de Données",
        school: "Cégep de Saint-Félicien, Québec, Canada (À distance)",
        meta: "GPA : 40.33/50 · Août 2016 – Août 2019"
      }
    ],
    languages: [
      { name: "Arabe", level: "Langue maternelle" },
      { name: "Français", level: "Compétence professionnelle" },
      { name: "Anglais", level: "Compétence professionnelle" }
    ]
  }
};

let currentLang = localStorage.getItem("cv-lang") || "en";
let currentSpecTab = "tldr";
let currentSkillFilter = "all";

function renderSpecPanel(data, animate = false) {
  const rows = data.specTabs[currentSpecTab] || data.specTabs.tldr;
  const specBody = document.getElementById("spec-body");
  specBody.innerHTML = rows
    .map(
      (r) => `
      <div class="spec-row">
        <span class="spec-key">${r.k}</span>
        <span class="spec-val ${r.hi ? "spec-val-highlight" : ""}">${r.v}</span>
      </div>`
    )
    .join("");
  if (animate) {
    specBody.classList.remove("animate-swap");
    void specBody.offsetWidth;
    specBody.classList.add("animate-swap");
  }
}

function renderSkills(data) {
  document.getElementById("skill-filters").innerHTML = data.skillFilters
    .map(
      (f) => `
      <button type="button" class="filter-pill ${f.id === currentSkillFilter ? "active" : ""}" data-skill-filter="${f.id}">
        ${f.label}
      </button>`
    )
    .join("");

  const groups =
    currentSkillFilter === "all"
      ? data.skills
      : data.skills.filter((g) => g.category === currentSkillFilter);

  document.getElementById("skills-grid").innerHTML = groups
    .map(
      (g, i) => `
      <div class="skill-group spotlight-card reveal" style="--reveal-delay:${i * 75}ms">
        <h3>${g.title}</h3>
        <div class="skill-items">
          ${g.items
            .map(
              (item) =>
                `<span class="skill-chip ${item.core ? "core" : ""}">${item.name}</span>`
            )
            .join("")}
        </div>
      </div>`
    )
    .join("");

  document.querySelectorAll("[data-skill-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentSkillFilter = btn.dataset.skillFilter;
      renderSkills(CV_DATA[currentLang]);
      refreshMotion();
    });
  });
}

function openProjectModal(projectId) {
  const data = CV_DATA[currentLang];
  const proj = data.projects.find((p) => p.id === projectId);
  if (!proj) return;

  const modal = document.getElementById("project-modal");
  document.getElementById("modal-content").innerHTML = `
    <span class="case-type">${proj.type}</span>
    <h2 id="modal-title" style="margin:0 0 0.75rem; font-size:1.35rem;">${proj.title}</h2>
    <div class="arch-flow">
      ${proj.flow
        .map((step, i) => (i > 0 ? `<span class="arch-arrow">→</span><span>${step}</span>` : `<span>${step}</span>`))
        .join("")}
    </div>
    <div class="modal-section">
      <h4>${data.ui["modal.problem"]}</h4>
      <p>${proj.problem}</p>
    </div>
    <div class="modal-section">
      <h4>${data.ui["modal.architecture"]}</h4>
      <ul>${proj.architecture.map((item) => `<li>${item}</li>`).join("")}</ul>
    </div>
    <div class="modal-section">
      <h4>${data.ui["modal.impact"]}</h4>
      <p>${proj.outcome}</p>
    </div>
    <div class="modal-section">
      <h4>${data.ui["modal.stack"]}</h4>
      <div class="tag-list" style="margin-top:0.5rem;">
        ${proj.tech.map((t) => `<span class="tag">${t}</span>`).join("")}
      </div>
    </div>
    ${
      proj.repo
        ? `<div style="margin-top:1.25rem;">
            <a href="${proj.repo}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${data.ui["case.source"]}</a>
          </div>`
        : ""
    }
  `;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  const modal = document.getElementById("project-modal");
  if (!modal.hidden) {
    modal.hidden = true;
    document.body.style.overflow = "";
  }
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 2800);
}

function renderCV(lang) {
  currentLang = lang;
  const data = CV_DATA[lang] || CV_DATA.en;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (data.ui[key]) el.textContent = data.ui[key];
  });

  ["download-pdf", "cta-pdf-link"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute("href", data.pdf);
  });

  renderSpecPanel(data);

  document.getElementById("impact-grid").innerHTML = data.impacts
    .map(
      (item, i) => `
      <article class="impact-card spotlight-card reveal" style="--reveal-delay:${i * 75}ms">
        <div class="impact-metric" data-metric="${item.metric}">${item.metric}</div>
        <div class="impact-label">${item.label}</div>
        <p class="impact-detail">${item.detail}</p>
      </article>`
    )
    .join("");

  const exp = data.experience;
  document.getElementById("experience-list").innerHTML = `
    <article class="exp-card reveal">
      <div class="exp-top">
        <div>
          <h3 class="exp-role">${exp.role}</h3>
          <div class="exp-company">${exp.company}</div>
        </div>
        <span class="exp-period">${exp.period}</span>
      </div>
      <div class="exp-pillars">
        ${exp.pillars
          .map(
            (p, i) => `
          <div class="pillar-item reveal" style="--reveal-delay:${i * 70}ms">
            <span class="pillar-tag">${p.tag}</span>
            <p>${p.text}</p>
          </div>`
          )
          .join("")}
      </div>
    </article>`;

  document.getElementById("projects-grid").innerHTML = data.projects
    .map(
      (proj, i) => `
      <article class="case-card spotlight-card reveal" style="--reveal-delay:${i * 90}ms">
        <div>
          <span class="case-type">${proj.type}</span>
          <h3>${proj.title}</h3>
          <p class="case-summary">${proj.summary}</p>
          <div class="arch-flow">
            ${proj.flow
              .map((step, i) => (i > 0 ? `<span class="arch-arrow">→</span><span>${step}</span>` : `<span>${step}</span>`))
              .join("")}
          </div>
          <div class="tag-list">
            ${proj.tech.map((t) => `<span class="tag">${t}</span>`).join("")}
          </div>
        </div>
        <div class="case-footer no-print">
          <button type="button" class="case-link-btn" data-open-project="${proj.id}">
            ${data.ui["case.inspect"]}
          </button>
          ${
            proj.repo
              ? `<a href="${proj.repo}" target="_blank" rel="noopener noreferrer" class="case-repo-link">${data.ui["case.source"]}</a>`
              : ""
          }
        </div>
      </article>`
    )
    .join("");

  document.getElementById("oss-grid").innerHTML = data.openSource
    .map(
      (repo, i) => `
      <a href="${repo.url}" target="_blank" rel="noopener noreferrer" class="oss-card spotlight-card reveal" style="--reveal-delay:${i * 70}ms">
        <div class="oss-card-top">
          <span class="oss-name">${repo.name}</span>
          <span class="oss-lang">${repo.lang}</span>
        </div>
        <p class="oss-desc">${repo.desc}</p>
      </a>`
    )
    .join("");

  document.querySelectorAll("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.dataset.openProject));
  });

  renderSkills(data);

  document.getElementById("cert-count").textContent = String(data.certifications.length);
  document.getElementById("certifications-list").innerHTML = data.certifications
    .map(
      (c) => `
      <li class="cert-item">
        <span><strong>${c.name}</strong> <span class="cert-issuer">— ${c.issuer}</span></span>
        <span class="cert-date">${c.date}</span>
      </li>`
    )
    .join("");

  document.getElementById("education-list").innerHTML = data.education
    .map(
      (edu) => `
      <div class="edu-item">
        <h4>${edu.degree}</h4>
        <p>${edu.school}</p>
        <p>${edu.meta}</p>
      </div>`
    )
    .join("");

  document.getElementById("languages-list").innerHTML = data.languages
    .map(
      (l) => `
      <li class="lang-item">
        <strong>${l.name}</strong>
        <span class="lang-level">${l.level}</span>
      </li>`
    )
    .join("");

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  document.querySelectorAll(".section-head, .cred-card, .cta-banner").forEach((el) => {
    el.classList.add("reveal");
  });
  document.querySelectorAll(".spec-panel").forEach((el) => {
    el.classList.add("spotlight-card");
  });

  refreshMotion();
}

function animateMetricText(el, finalText) {
  const match = finalText.match(/^([^\d]*)(\d+(?:[.,]\d+)?)(.*)$/);
  if (!match || finalText.includes("→")) return;
  const [, prefix, numStr, suffix] = match;
  const decimalSep = numStr.includes(",") ? "," : numStr.includes(".") ? "." : "";
  const decimals = decimalSep ? numStr.split(decimalSep)[1].length : 0;
  const target = parseFloat(numStr.replace(",", "."));
  const duration = 900;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const val = (target * eased).toFixed(decimals);
    el.textContent = `${prefix}${decimalSep === "," ? val.replace(".", ",") : val}${suffix}`;
    if (progress < 1) requestAnimationFrame(tick);
    else el.textContent = finalText;
  }

  requestAnimationFrame(tick);
}

let revealObserver;

function refreshMotion() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll(".spotlight-card").forEach((card) => {
    if (card.dataset.spotlightBound) return;
    card.dataset.spotlightBound = "1";
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  const revealEls = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  if (revealObserver) revealObserver.disconnect();
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        const metricEl = entry.target.querySelector(".impact-metric[data-metric]");
        if (metricEl && !metricEl.dataset.counted) {
          metricEl.dataset.counted = "1";
          animateMetricText(metricEl, metricEl.dataset.metric);
        }
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  revealEls.forEach((el) => revealObserver.observe(el));
}

function initScrollChrome() {
  const bar = document.getElementById("scroll-progress");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  function onScroll() {
    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - window.innerHeight;
    if (bar && maxScroll > 0) {
      bar.style.width = `${Math.min((window.scrollY / maxScroll) * 100, 100)}%`;
    }

    const offset = window.scrollY + 140;
    let activeId = "";
    for (const sec of sections) {
      if (sec.offsetTop <= offset) activeId = sec.id;
    }
    navLinks.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${activeId}`);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function initTheme() {
  const saved = localStorage.getItem("cv-theme") || "dark";
  document.documentElement.setAttribute("data-theme", saved);

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("cv-theme", next);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initScrollChrome();
  renderCV(currentLang);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      localStorage.setItem("cv-lang", lang);
      renderCV(lang);
    });
  });

  document.querySelectorAll("[data-spec-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      currentSpecTab = tab.dataset.specTab;
      document.querySelectorAll("[data-spec-tab]").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderSpecPanel(CV_DATA[currentLang], true);
    });
  });

  document.getElementById("copy-email-btn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      showToast(CV_DATA[currentLang].ui["toast.copied"]);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
});
