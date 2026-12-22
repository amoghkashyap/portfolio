// Single bilingual source for the site. Plain strings are shared by both languages;
// { en, de } objects are resolved by the `t` filter.

export default {
  person: {
    name: "Amogh Harishanand Kashyap",
    shortName: "Amogh Kashyap",
    email: "amogh.harishanand.kashyap@volkswagen.de",
    phone: "+49 152 54913957",
    phoneHref: "tel:+4915254913957",
    location: { en: "Wolfsburg, Germany", de: "Wolfsburg, Deutschland" },
    socials: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/amoghhkashyap/" },
      { label: "XING", href: "https://www.xing.com/profile/AmoghHarishanand_Kashyap/web_profiles?nwt_nav=profile_icon" },
    ],
  },

  meta: {
    title: {
      en: "Amogh Kashyap — Solutions Architect & Product Owner",
      de: "Amogh Kashyap — Solutions Architect & Product Owner",
    },
    description: {
      en: "Solutions Architect and Product Owner with 8+ years turning complex cloud, data and IoT systems into platforms teams can build on, now bringing AI-accelerated delivery into engineering.",
      de: "Solutions Architect und Product Owner mit über 8 Jahren Erfahrung darin, komplexe Cloud-, Daten- und IoT-Systeme in Plattformen zu verwandeln, auf denen Teams aufbauen können – heute mit KI-beschleunigter Softwarelieferung.",
    },
  },

  ui: {
    skip: { en: "Skip to content", de: "Zum Inhalt springen" },
    menu: { en: "Menu", de: "Menü" },
    close: { en: "Close", de: "Schließen" },
    otherLang: { en: "Deutsch", de: "English" },
    otherLangCode: { en: "de", de: "en" },
    otherLangHref: { en: "/de/", de: "/" },
    nav: {
      en: [
        ["#about", "About"],
        ["#experience", "Experience"],
        ["#projects", "Projects"],
        ["#speaking", "Speaking"],
        ["#credentials", "Credentials"],
        ["#life", "Life"],
        ["#contact", "Contact"],
      ],
      de: [
        ["#about", "Über mich"],
        ["#experience", "Erfahrung"],
        ["#projects", "Projekte"],
        ["#speaking", "Vorträge"],
        ["#credentials", "Qualifikationen"],
        ["#life", "Privat"],
        ["#contact", "Kontakt"],
      ],
    },
    readMore: { en: "Read the full story", de: "Ganze Geschichte lesen" },
    viewDetails: { en: "View details", de: "Details ansehen" },
    viewDocument: { en: "View photo or certificate", de: "Foto oder Urkunde ansehen" },
    tech: { en: "Technologies", de: "Technologien" },
    translated: {
      en: "",
      de: "Aus dem Englischen übersetzt",
    },
    backToTop: { en: "Back to top", de: "Nach oben" },
    footer: {
      en: "Built with Eleventy. Every photo on this site is from my own journey.",
      de: "Erstellt mit Eleventy. Alle Fotos auf dieser Seite stammen aus meinem eigenen Weg.",
    },
  },

  hero: {
    eyebrow: { en: "Solutions Architect & Product Owner · Volkswagen AG", de: "Solutions Architect & Product Owner · Volkswagen AG" },
    title: {
      en: "I make complex platforms simple to build on.",
      de: "Ich mache komplexe Plattformen einfach nutzbar.",
    },
    lede: {
      en: "Hi, I’m Amogh. For 8+ years I have shaped cloud, data and IoT platforms across telecom, industrial and enterprise settings. I set the architecture and the guardrails, lead cross-vendor teams, and make the path from idea to production shorter, now with AI-accelerated workflows.",
      de: "Hallo, ich bin Amogh. Seit über 8 Jahren gestalte ich Cloud-, Daten- und IoT-Plattformen in Telekommunikation, Industrie und Konzernumfeld. Ich setze Architektur und Leitplanken, führe herstellerübergreifende Teams und verkürze den Weg von der Idee in die Produktion, heute auch mit KI-beschleunigten Abläufen.",
    },
    primary: { en: "See my work", de: "Meine Arbeit ansehen" },
    secondary: { en: "Get in touch", de: "Kontakt aufnehmen" },
    portraitAlt: { en: "Portrait of Amogh Kashyap", de: "Porträt von Amogh Kashyap" },
    status: {
      en: "Solution architecture · Platform product leadership · AI enablement",
      de: "Lösungsarchitektur · Plattform-Produktführung · KI-Enablement",
    },
    statusLabel: { en: "Open to", de: "Offen für" },
  },

  metrics: [
    { value: "8+", label: { en: "years building cloud, IoT and data platforms", de: "Jahre Erfahrung mit Cloud-, IoT- und Datenplattformen" } },
    { value: { en: "€1.2M", de: "1,2 Mio. €" }, label: { en: "annual business value from an AI platform I owned", de: "jährlicher Geschäftswert durch eine KI-Plattform in meiner Verantwortung" } },
    { value: "12", label: { en: "production sites served by my current platform", de: "Standorte, die meine aktuelle Plattform nutzen" } },
    { value: "7–10", label: { en: "engineers coordinated across two vendor companies", de: "Entwickler aus zwei Dienstleisterfirmen koordiniert" } },
  ],

  about: {
    kicker: { en: "About me", de: "Über mich" },
    title: { en: "I build the platform and the process around it", de: "Ich baue die Plattform und den Prozess drumherum" },
    paragraphs: {
      en: [
        "Teams rarely struggle with the technology itself. They struggle with everything around it: unclear ownership, slow environments, inconsistent standards. My job is to remove that friction. I design the architecture, turn it into reusable templates and guardrails, and own the product decisions so engineers can focus on building.",
        "My background runs from electronics and telecom R&D through industrial IoT to enterprise cloud platforms. That range lets me talk to the people who use a system, the engineers who build it and the stakeholders who fund it, and get them pulling in the same direction.",
        "Today I spend less time writing code and more time making development itself faster and safer: AI guardrails, agent skills and plugins that let whole teams use AI-assisted workflows with confidence. I’m currently preparing for Anthropic’s Claude Certified Architect – Foundations exam.",
      ],
      de: [
        "Teams scheitern selten an der Technologie selbst, sondern an allem drumherum: unklare Verantwortung, langsame Umgebungen, uneinheitliche Standards. Meine Aufgabe ist es, diese Reibung zu beseitigen. Ich entwerfe die Architektur, mache daraus wiederverwendbare Vorlagen und Leitplanken und treffe die Produktentscheidungen, damit sich Entwickler aufs Bauen konzentrieren können.",
        "Mein Weg führt von Elektronik und Telekommunikations-F&E über industrielles IoT bis zu Cloud-Plattformen im Konzern. Dadurch spreche ich die Sprache der Anwender, der Entwickler und der Stakeholder, die das Budget geben, und bringe sie in dieselbe Richtung.",
        "Heute schreibe ich weniger Code und sorge stattdessen dafür, dass Entwicklung schneller und sicherer wird: KI-Leitplanken, Agent-Skills und Plugins, mit denen ganze Teams KI-gestützte Abläufe verlässlich nutzen. Derzeit bereite ich mich auf die Prüfung „Claude Certified Architect – Foundations“ von Anthropic vor.",
      ],
    },
    quote: {
      en: "The best platform is the one engineers stop noticing, because it simply works.",
      de: "Die beste Plattform ist die, die Entwickler gar nicht mehr bemerken, weil sie einfach funktioniert.",
    },
    bringTitle: { en: "What I bring to a team", de: "Was ich in ein Team einbringe" },
    bring: [
      {
        title: { en: "Architecture that ships", de: "Architektur, die in Produktion geht" },
        text: { en: "Multi-account cloud designs, event-driven pipelines and reusable infrastructure templates that pass enterprise security and compliance.", de: "Multi-Account-Cloud-Designs, ereignisgesteuerte Pipelines und wiederverwendbare Infrastrukturvorlagen, die Sicherheits- und Compliance-Anforderungen im Konzern erfüllen." },
      },
      {
        title: { en: "Product ownership", de: "Produktverantwortung" },
        text: { en: "Roadmaps, sprint and PI planning, and clear trade-offs across business units and stakeholders.", de: "Roadmaps, Sprint- und PI-Planung sowie klare Abwägungen über Geschäftsbereiche und Stakeholder hinweg." },
      },
      {
        title: { en: "Cross-vendor leadership", de: "Herstellerübergreifende Führung" },
        text: { en: "One team, one way of working: code reviews, Git governance and mentoring for engineers from several companies.", de: "Ein Team, eine Arbeitsweise: Code-Reviews, Git-Governance und Mentoring für Entwickler aus mehreren Firmen." },
      },
      {
        title: { en: "AI-accelerated delivery", de: "KI-beschleunigte Lieferung" },
        text: { en: "Guardrails, agent skills and plugins that make AI-assisted development safe, repeatable and fast.", de: "Leitplanken, Agent-Skills und Plugins, die KI-gestützte Entwicklung sicher, wiederholbar und schnell machen." },
      },
    ],
  },

  experience: {
    kicker: { en: "Career", de: "Werdegang" },
    title: { en: "Experience at a glance", de: "Erfahrung im Überblick" },
    intro: {
      en: "The short version. The full stories are in the projects below.",
      de: "Die Kurzfassung. Die ganzen Geschichten stehen unten bei den Projekten.",
    },
    items: [
      {
        dates: { en: "Nov 2022 – Present", de: "Nov. 2022 – heute" },
        role: { en: "Solutions Architect & Product Owner", de: "Solutions Architect & Product Owner" },
        org: "Volkswagen AG",
        place: "Wolfsburg",
        summary: {
          en: "Architect and product owner for data platforms used across several Volkswagen Group brands.",
          de: "Architekt und Product Owner für Datenplattformen, die von mehreren Marken des Volkswagen Konzerns genutzt werden.",
        },
        highlights: {
          en: [
            "Consolidating three brand-specific legacy systems into one cloud platform for 12 production sites.",
            "Delivered €1.2M in annual business value as product owner of an AI platform.",
            "Lead a 7–10 person engineering team across two vendor companies, from roadmap to release.",
            "Introduced a template-based deployment framework and AI-assisted workflows that speed up delivery.",
          ],
          de: [
            "Zusammenführung von drei markenspezifischen Altsystemen zu einer Cloud-Plattform für 12 Standorte.",
            "1,2 Mio. € jährlichen Geschäftswert als Product Owner einer KI-Plattform erzielt.",
            "Führung eines Entwicklungsteams von 7–10 Personen aus zwei Dienstleisterfirmen, von der Roadmap bis zum Release.",
            "Ein vorlagenbasiertes Deployment-Framework und KI-gestützte Abläufe eingeführt, die die Lieferung beschleunigen.",
          ],
        },
      },
      {
        dates: { en: "Aug 2021 – Oct 2022", de: "Aug. 2021 – Okt. 2022" },
        role: { en: "Technology Expert", de: "Technology Expert" },
        org: "IMS Gear",
        place: "Donaueschingen",
        summary: {
          en: "After my master’s thesis at IMS Gear, I focused on deploying, maintaining and securing production applications on company servers.",
          de: "Nach meiner Masterarbeit bei IMS Gear lag mein Schwerpunkt auf der Bereitstellung, Wartung und Absicherung von Produktionsanwendungen auf den Unternehmensservern.",
        },
        highlights: {
          en: [
            "Deployed, maintained and security-hardened publicly accessible production applications on company servers.",
            "Improved system stability and proposed analytics-as-a-service platform capabilities.",
            "Interviewed and evaluated technical intern candidates.",
            "Earlier master’s thesis: designed a €20 IoT board and cloud platform as an alternative to a €30,000 test bench (99.9% cheaper).",
          ],
          de: [
            "Öffentlich erreichbare Produktionsanwendungen auf Unternehmensservern bereitgestellt, gewartet und abgesichert.",
            "Die Systemstabilität verbessert und Funktionen für eine Analytics-as-a-Service-Plattform vorgeschlagen.",
            "Bewerbungsgespräche mit technischen Praktikanten geführt und Kandidaten bewertet.",
            "Vorherige Masterarbeit: Eine IoT-Platine für 20 € samt Cloud-Plattform als Alternative zu einem Prüfstand für 30.000 € entwickelt (99,9 % günstiger).",
          ],
        },
      },
      {
        dates: { en: "Jun 2017 – Aug 2019", de: "Juni 2017 – Aug. 2019" },
        role: { en: "R&D Engineer, Digital Automation Cloud & incubation", de: "R&D Engineer, Digital Automation Cloud & Incubation" },
        org: "Nokia",
        place: "Bengaluru",
        summary: {
          en: "Built and demonstrated early-stage products where cloud, robotics and AI met.",
          de: "Frühphasige Produkte an der Schnittstelle von Cloud, Robotik und KI gebaut und vorgeführt.",
        },
        highlights: {
          en: [
            "Part of the Nokia team that won the international UAE Drones for Good Award (US $1M).",
            "Built real-time telemetry services for autonomous robots in an Omron partnership.",
            "Led a 3-person team to second place in Nokia’s i-invent innovation campaign.",
            "Demonstrated a telepresence robot to global stakeholders at the 5G India Conference 2018.",
          ],
          de: [
            "Teil des Nokia-Teams, das den internationalen UAE Drones for Good Award (1 Mio. US-$) gewann.",
            "Echtzeit-Telemetriedienste für autonome Roboter in einer Partnerschaft mit Omron gebaut.",
            "Ein 3-köpfiges Team zum zweiten Platz in der Nokia-Innovationskampagne i-invent geführt.",
            "Einen Telepräsenzroboter auf der 5G India Conference 2018 vor internationalen Stakeholdern vorgeführt.",
          ],
        },
        photos: [
          {
            src: "pic16.jpg",
            alt: { en: "Amogh presenting a virtual-reality demonstration to a visitor at a Nokia event", de: "Amogh zeigt einem Besucher auf einer Nokia-Veranstaltung eine Virtual-Reality-Demonstration" },
            caption: { en: "Demonstrating to visiting stakeholders", de: "Vorführung für Besucher" },
          },
          {
            src: "pic25.jpg",
            alt: { en: "Amogh and his team at their i-invent booth for the Intelligent Nutrition Management System, next to a fridge and laptops", de: "Amogh und sein Team an ihrem i-invent-Stand zum Intelligent Nutrition Management System, neben einem Kühlschrank und Laptops" },
            caption: { en: "Our i-invent booth", de: "Unser i-invent-Stand" },
          },
          {
            src: "pic10.jpg",
            alt: { en: "Amogh and his team on stage receiving the i-invent Innovation Runner-up award", de: "Amogh und sein Team auf der Bühne bei der Verleihung des zweiten Platzes von i-invent" },
            caption: { en: "i-invent runner-up award", de: "Zweiter Platz bei i-invent" },
          },
        ],
      },
    ],
  },

  expertise: {
    kicker: { en: "Specialisation", de: "Schwerpunkte" },
    title: { en: "What I work on", de: "Woran ich arbeite" },
    areas: [
      {
        title: { en: "Product ownership & technical leadership", de: "Produktverantwortung & technische Führung" },
        bullets: {
          en: ["Roadmaps, sprint and PI planning", "Cross-vendor team coordination and mentoring", "Stakeholder alignment across business units", "Turning user needs into clear requirements"],
          de: ["Roadmaps, Sprint- und PI-Planung", "Koordination und Mentoring herstellerübergreifender Teams", "Stakeholder-Abstimmung über Geschäftsbereiche hinweg", "Nutzerbedürfnisse in klare Anforderungen übersetzen"],
        },
      },
      {
        title: { en: "Cloud architecture & platform engineering", de: "Cloud-Architektur & Platform Engineering" },
        bullets: {
          en: ["Multi-account, multi-tenant AWS platforms", "Event-driven pipelines processing 10+ GB a day", "Infrastructure as Code and reusable deployment templates", "Enterprise security and compliance by design"],
          de: ["Multi-Account- und mandantenfähige AWS-Plattformen", "Ereignisgesteuerte Pipelines für über 10 GB pro Tag", "Infrastructure as Code und wiederverwendbare Deployment-Vorlagen", "Sicherheit und Compliance im Konzern von Anfang an"],
        },
      },
      {
        title: { en: "AI enablement & governance", de: "KI-Enablement & Governance" },
        bullets: {
          en: ["Guardrails for safe, compliant AI-assisted development", "Agent skills and plugins that encode team know-how", "AI-accelerated automation of delivery workflows", "Claude Certified Architect – Foundations (in progress)"],
          de: ["Leitplanken für sichere, regelkonforme KI-gestützte Entwicklung", "Agent-Skills und Plugins, die Teamwissen nutzbar machen", "KI-beschleunigte Automatisierung von Lieferprozessen", "Claude Certified Architect – Foundations (in Vorbereitung)"],
        },
      },
      {
        title: { en: "Data, IoT & integration", de: "Daten, IoT & Integration" },
        bullets: {
          en: ["Real-time telemetry from devices and machines", "IoT protocols such as MQTT and OPC UA", "Data lakes and analytics on S3 and Athena", "APIs with REST, gRPC and WebSockets"],
          de: ["Echtzeit-Telemetrie von Geräten und Maschinen", "IoT-Protokolle wie MQTT und OPC UA", "Data Lakes und Analysen mit S3 und Athena", "APIs mit REST, gRPC und WebSockets"],
        },
      },
    ],
    skillsTitle: { en: "Toolbox", de: "Werkzeugkasten" },
    skills: [
      { group: { en: "Cloud platforms", de: "Cloud-Plattformen" }, items: ["AWS", "Azure", "GCP (Google Cloud)"] },
      { group: { en: "AWS services", de: "AWS-Dienste" }, items: ["SageMaker", "Bedrock", "Glue", "EC2", "ECS Fargate", "EKS", "Lambda", "S3", "VPC", "IAM", "KMS", "Secrets Manager", "Step Functions", "SNS", "SQS", "Kinesis", "Athena", "CloudWatch", "CloudTrail"] },
      { group: { en: "Architecture & AI", de: "Architektur & KI" }, items: ["Solution Architecture", "Platform Engineering", "ML Training Pipelines", "AI Deployment", "Multi-Account Architecture", "Cloud Governance", "Microservices", "Serverless", "Event-Driven Architecture", "Distributed Systems", "High Availability", "Disaster Recovery", "ADRs", "AI guardrails", "Agent skills", "Plugin development", "AI workflow automation"] },
      { group: { en: "Infrastructure & DevOps", de: "Infrastruktur & DevOps" }, items: ["AWS CDK", "CloudFormation", "Terraform", "Docker", "Kubernetes", "Jenkins", "GitLab CI", "CodePipeline", "CodeBuild", "CI/CD", "Git", "AWS Cost Optimization", "SLIs/SLOs/SLAs"] },
      { group: { en: "Programming & scripting", de: "Programmierung & Skripting" }, items: ["Python", "C#", "Go", "Java", "C++", "JavaScript", "Bash", "Node.js"] },
      { group: { en: "Integration, data & databases", de: "Integration, Daten & Datenbanken" }, items: ["Kafka", "MQTT", "OPC UA", "REST", "gRPC", "GraphQL", "MongoDB", "MySQL", "Redis", "Memcached (Memcache)", "NoSQL", "Wide-column databases", "WebSockets", "ESP32", "Raspberry Pi"] },
      { group: { en: "Tools", de: "Werkzeuge" }, items: ["Jira", "Confluence", "SonarQube", "Grafana", "NGINX", "Postman", "UML", "Scrum", "PI planning"] },
    ],
  },

  projects: {
    kicker: { en: "Portfolio", de: "Portfolio" },
    title: { en: "Projects", de: "Projekte" },
    intro: {
      en: "Selected work from Volkswagen, IMS Gear, Nokia and university. Open any card for the full story.",
      de: "Ausgewählte Arbeiten bei Volkswagen, IMS Gear, Nokia und im Studium. Jede Karte öffnet die ganze Geschichte.",
    },
    filters: [
      { id: "all", label: { en: "All", de: "Alle" } },
      { id: "professional", label: { en: "Professional", de: "Beruflich" } },
      { id: "innovation", label: { en: "Innovation & awards", de: "Innovation & Preise" } },
      { id: "publications", label: { en: "Publications", de: "Publikationen" } },
      { id: "academic", label: { en: "Master’s", de: "Master" } },
    ],
    items: [
      {
        id: "dbt",
        category: "professional",
        org: "Volkswagen AG · 2024 – present",
        title: { en: "Database Technology (DBT) platform", de: "Plattform Database Technology (DBT)" },
        summary: { en: "A business-critical cloud platform consolidating three brand-specific body-shop databases for 12 plants, nominated for a Volkswagen Group production innovation award.", de: "Eine geschäftskritische Cloud-Plattform führt drei markenspezifische Karosseriebau-Datenbanken für 12 Werke zusammen und wurde für einen Innovationspreis für die Produktion im Volkswagen Konzern nominiert." },
        tech: "AWS multi-account, Kinesis, SQS, S3, Athena, OPC UA, containers, AWS CDK, feature flags",
        body: {
          en: [
            "Three Volkswagen Group brands each ran their own database system for body-shop engineering data. As Product Owner and primary technical decision-maker, I steer the development and consolidation of these systems into a single business-critical cloud platform.",
            "The platform serves body shop engineers, quality analysts and process planners in 12 plants. I designed a secure multi-account AWS topology that separates pipeline, application and data-lake environments, and real-time telemetry from welding controllers streams in over OPC UA.",
            "To scale delivery, I designed a template-based deployment framework that lets my core team govern cloud-native environments while external developers contribute safely. Two AI modules, for quality scoring and anomaly detection, are switched on plant by plant with feature flags, so a new plant can be onboarded without downtime.",
            "The DBT platform was nominated for a Volkswagen Group production innovation award, recognizing its potential to standardize welding technology and support rollout across the production network.",
          ],
          de: [
            "Drei Marken des Volkswagen Konzerns betrieben jeweils ein eigenes Datenbanksystem für Karosseriebau-Daten. Als Product Owner und technischer Hauptentscheider steuere ich die Entwicklung und Zusammenführung dieser Systeme zu einer geschäftskritischen Cloud-Plattform.",
            "Die Plattform dient Karosseriebau-Ingenieuren, Qualitätsanalysten und Prozessplanern in 12 Werken. Ich habe eine sichere Multi-Account-AWS-Topologie mit getrennten Pipeline-, Anwendungs- und Data-Lake-Umgebungen entworfen; Telemetrie von Schweißsteuerungen fließt in Echtzeit über OPC UA ein.",
            "Für skalierbare Lieferung habe ich ein vorlagenbasiertes Deployment-Framework entworfen, mit dem mein Kernteam Cloud-native Umgebungen steuert und externe Entwickler sicher beitragen können. Zwei KI-Module für Qualitätsbewertung und Anomalieerkennung werden per Feature-Flag Werk für Werk aktiviert, sodass neue Werke ohne Ausfallzeit angebunden werden.",
            "Die DBT-Plattform wurde für einen Innovationspreis für die Produktion im Volkswagen Konzern nominiert. Die Nominierung würdigt ihr Potenzial, die Schweißtechnik zu standardisieren und den Rollout im Produktionsnetzwerk zu unterstützen.",
          ],
        },
      },
      {
        id: "scb",
        category: "professional",
        org: "Volkswagen AG · 2022 – 2024",
        title: { en: "Smart Car Body (SCB) AI platform", de: "KI-Plattform Smart Car Body (SCB)" },
        summary: { en: "€1.2M a year in business value from faster error detection in car body production.", de: "1,2 Mio. € Geschäftswert pro Jahr durch schnellere Fehlererkennung im Karosseriebau." },
        tech: "AWS, Python, Docker, microservices, ML workflows, CI/CD",
        body: {
          en: [
            "As Product Owner and Solutions Architect, I led data integration and production operations for an AI platform that improves dimensional precision in car body production.",
            "The platform uses Volkswagen’s patented Coupled Process Analysis (CPA) algorithm. My part was making it run reliably in production: designing scalable microservices on AWS, coordinating ML workflows and data ingestion with external suppliers, and rolling the system out smoothly.",
            "Faster error detection and better dimensional accuracy delivered €1.2M in annual business value.",
          ],
          de: [
            "Als Product Owner und Solutions Architect habe ich Datenintegration und Produktionsbetrieb einer KI-Plattform verantwortet, die die Maßhaltigkeit im Karosseriebau verbessert.",
            "Die Plattform nutzt den patentierten Algorithmus Coupled Process Analysis (CPA) von Volkswagen. Meine Aufgabe war der zuverlässige Produktionsbetrieb: skalierbare Microservices auf AWS entwerfen, ML-Workflows und Datenaufnahme mit externen Lieferanten koordinieren und das System reibungslos ausrollen.",
            "Schnellere Fehlererkennung und höhere Maßgenauigkeit brachten 1,2 Mio. € jährlichen Geschäftswert.",
          ],
        },
      },
      {
        id: "thesis",
        category: "professional academic",
        org: "IMS Gear · 2021 – 2022",
        title: { en: "Production applications & IoT condition monitoring", de: "Produktionsanwendungen & IoT-Zustandsüberwachung" },
        summary: { en: "Production application deployment and security, following an IoT condition-monitoring master’s thesis.", de: "Bereitstellung und Absicherung von Produktionsanwendungen nach einer Masterarbeit zur IoT-Zustandsüberwachung." },
        body: {
          en: [
            "As a Technology Expert at IMS Gear from August 2021 to October 2022, I managed the deployment, maintenance and security hardening of publicly accessible applications on company infrastructure.",
            "I improved system stability, proposed analytics-as-a-service platform capabilities, and conducted technical interviews and candidate evaluations for engineering interns.",
            "Earlier, for my master’s thesis from February to July 2021, I developed an IoT-based condition-monitoring platform to detect faulty parts and monitor actuator health through frequency analysis of current signals.",
            "I designed a custom ESP32-based PCB with Hall-effect sensors using KiCad, reducing test bench costs from €30,000 to €20 (99.9%). The cloud platform used Docker-containerised microservices for device management, data storage, heartbeat monitoring and dashboards, with MQTT and HTTP for device-to-cloud communication.",
          ],
          de: [
            "Als Technology Expert bei IMS Gear von August 2021 bis Oktober 2022 verantwortete ich die Bereitstellung, Wartung und Absicherung öffentlich erreichbarer Anwendungen auf der Unternehmensinfrastruktur.",
            "Ich verbesserte die Systemstabilität, schlug Funktionen für eine Analytics-as-a-Service-Plattform vor und führte technische Bewerbungsgespräche sowie Kandidatenbewertungen für Ingenieurspraktika durch.",
            "Zuvor entwickelte ich für meine Masterarbeit von Februar bis Juli 2021 eine IoT-basierte Plattform zur Zustandsüberwachung, die fehlerhafte Teile erkennt und den Zustand von Aktuatoren durch Frequenzanalyse von Stromsignalen überwacht.",
            "Ich entwarf mit KiCad eine eigene ESP32-basierte Platine mit Hall-Sensoren und senkte damit die Prüfstandskosten von 30.000 € auf 20 € (99,9 %). Die Cloud-Plattform nutzte Docker-containerisierte Microservices für Geräteverwaltung, Datenspeicherung, Heartbeat-Überwachung und Dashboards sowie MQTT und HTTP für die Gerätekommunikation.",
          ],
        },
      },
      {
        id: "drones",
        category: "professional",
        org: "Nokia · 2017 – 2019",
        image: "pic4.jpg",
        alt: { en: "Drone icon", de: "Drohnen-Symbol" },
        title: { en: "Software features for drones", de: "Softwarefunktionen für Drohnen" },
        summary: { en: "A scalable task manager for drone software and flight controllers.", de: "Ein skalierbarer Task-Manager für Drohnensoftware und Flugsteuerung." },
        tech: "Go, Docker, Redis, Kubernetes",
        body: {
          en: ["I helped the Nokia R&D team develop a scalable task manager that balances load between the drone software and the flight controller and adds task-scheduling features."],
          de: ["Ich habe das R&D-Team von Nokia bei der Entwicklung eines skalierbaren Task-Managers unterstützt, der die Last zwischen Drohnensoftware und Flugsteuerung verteilt und Funktionen zur Aufgabenplanung bietet."],
        },
      },
      {
        id: "robots",
        category: "professional",
        org: "Nokia · 2017 – 2019",
        image: "pic9.jpg",
        alt: { en: "Robot arm icon", de: "Roboterarm-Symbol" },
        title: { en: "Robot fleet management for enterprises", de: "Flottenmanagement für Roboter in Unternehmen" },
        summary: { en: "Stable APIs, telemetry and vendor integration for fleets of autonomous robots.", de: "Stabile APIs, Telemetrie und Herstellerintegration für Flotten autonomer Roboter." },
        tech: "Java, Go, Docker, Memcache, Cassandra, REST, gRPC, Telnet",
        body: {
          en: [
            "I helped the Nokia R&D team build and expose stable APIs to other microservices for autonomous robots. I also worked closely with third-party robot vendors and on retrieving telemetry and other data from the robots.",
            "The first phase was an autonomous indoor delivery service for enterprises. A user registered with their face and location and requested an item; the robot left its station, picked up the item and delivered it, recognising the user by face.",
            "The second phase was autonomous waste management: a robot emptied bins once they reached a threshold and took the waste to a collection point. I was mainly responsible for telemetry and the robot’s operating data, such as speed and direction. Because the fleet mixed robots with different interfaces, I also built a mediation layer for communicating with the various vendors.",
          ],
          de: [
            "Ich habe das R&D-Team von Nokia beim Aufbau stabiler APIs für autonome Roboter unterstützt, die anderen Microservices bereitgestellt wurden. Außerdem habe ich eng mit Roboterherstellern zusammengearbeitet und Telemetrie- sowie weitere Daten aus den Robotern abgerufen.",
            "In der ersten Phase entstand ein autonomer Innen-Lieferdienst für Unternehmen. Nutzer registrierten sich mit Gesicht und Standort und forderten einen Gegenstand an; der Roboter fuhr los, holte ihn ab und lieferte ihn aus, wobei er den Nutzer per Gesichtserkennung identifizierte.",
            "In der zweiten Phase ging es um autonomes Abfallmanagement: Ein Roboter leerte Behälter ab einem Füllstand und brachte den Abfall zu einer Sammelstelle. Ich war vor allem für Telemetrie und Betriebsdaten wie Geschwindigkeit und Richtung zuständig. Da die Flotte Roboter mit unterschiedlichen Schnittstellen umfasste, habe ich zudem eine Vermittlungsschicht für die Kommunikation mit den verschiedenen Herstellern entwickelt.",
          ],
        },
      },
      {
        id: "cnn",
        category: "professional",
        org: "Nokia · 2018",
        image: "pic5.jpg",
        alt: { en: "Embedded computing board", de: "Embedded-Rechnerplatine" },
        title: { en: "Object detection and tracking with CNNs", de: "Objekterkennung und -verfolgung mit CNNs" },
        summary: { en: "Finding people and vehicles from high altitude, on GPUs and on the drone itself.", de: "Menschen und Fahrzeuge aus großer Höhe erkennen, auf GPUs und direkt auf der Drohne." },
        tech: "Python 3, Jupyter, CUDA, TensorFlow, Keras, cuDNN, ResNet-100/150, RetinaNet, NVIDIA V100, GTX 1080 Ti, Jetson TX2",
        body: {
          en: [
            "I helped the Nokia R&D team develop convolutional neural networks that detect and track people and vehicles from very high altitudes, using TensorFlow and Keras. I worked on data and model preparation and on training the models on GPUs.",
            "I also used the Jetson TX2 to run analytics and computation on the drone itself. This work was part of the Nokia project that won the international category of the UAE Drones for Good Award.",
          ],
          de: [
            "Ich habe das R&D-Team von Nokia bei der Entwicklung von Convolutional Neural Networks mit TensorFlow und Keras unterstützt, die Menschen und Fahrzeuge aus sehr großer Höhe erkennen und verfolgen. Ich habe an Daten- und Modellvorbereitung sowie am Training auf GPUs gearbeitet.",
            "Außerdem habe ich mit dem Jetson TX2 Analysen und Berechnungen direkt auf der Drohne umgesetzt. Diese Arbeit war Teil des Nokia-Projekts, das die internationale Kategorie des UAE Drones for Good Award gewann.",
          ],
        },
      },
      {
        id: "hackathon",
        category: "innovation",
        org: "Nokia · Intra-Nokia Hackathon",
        image: "pic6.jpg",
        alt: { en: "Amogh with his team at the Intra-Nokia Hackathon", de: "Amogh mit seinem Team beim Intra-Nokia-Hackathon" },
        title: { en: "Intra-Nokia Hackathon finalist", de: "Finalist beim Intra-Nokia-Hackathon" },
        summary: { en: "Deep learning that spots illegally parked cars and alerts owners and police.", de: "Deep Learning erkennt Falschparker und benachrichtigt Halter und Polizei." },
        tech: "Azure, Java, MongoDB, REST, gRPC",
        body: {
          en: [
            "Traffic congestion is often caused by cars parked in no-parking zones, knowingly or not, and police patrols that check these areas add even more traffic and pollution.",
            "We proposed a deep-learning system that monitors vehicles, recognises them and their number plates, looks up the owner and sends a warning after a time set by the authorities. The local police are notified so they can tow the car, saving people, fuel and emissions. A dashboard at local police stations showed traffic violations and their status across the city.",
          ],
          de: [
            "Staus entstehen oft durch Autos, die bewusst oder unbewusst im Halteverbot parken, und Polizeistreifen, die diese Bereiche kontrollieren, verursachen zusätzlichen Verkehr und Emissionen.",
            "Wir haben ein Deep-Learning-System vorgeschlagen, das Fahrzeuge überwacht, sie samt Kennzeichen erkennt, den Halter ermittelt und nach einer von der Behörde festgelegten Zeit eine Warnung schickt. Die örtliche Polizei wird benachrichtigt und kann das Auto abschleppen, was Personal, Kraftstoff und Emissionen spart. Ein Dashboard in den Polizeistationen zeigte Verkehrsverstöße und ihren Status in der ganzen Stadt.",
          ],
        },
      },
      {
        id: "iinvent",
        category: "innovation",
        org: "Nokia · i-invent campaign",
        image: "pic10.jpg",
        detailImage: "pic25.jpg",
        alt: { en: "i-invent innovation campaign award", de: "Auszeichnung der Innovationskampagne i-invent" },
        title: { en: "i-invent runner-up: Intelligent Nutrition Management System", de: "Zweiter Platz bei i-invent: Intelligent Nutrition Management System" },
        summary: { en: "AI that tracks food freshness and suggests recipes from what is in the fridge.", de: "KI, die Lebensmittelfrische verfolgt und Rezepte aus dem Kühlschrankinhalt vorschlägt." },
        tech: "Python, Angular 7, CSS, Bootstrap, Google Cloud, Docker, Cassandra, REST, gRPC, Raspberry Pi with PIR sensor",
        body: {
          en: [
            "I led a small team that built a platform for managing food in refrigerators and containers. It used AI to recognise ingredients and judge their quality.",
            "A web interface and an Android app showed the status of each item with nutritional information and suggested recipes from the available ingredients. Registered users were notified when food was about to spoil. The project came second in Nokia’s i-invent innovation campaign.",
          ],
          de: [
            "Ich habe ein kleines Team geleitet, das eine Plattform zur Verwaltung von Lebensmitteln in Kühlschränken und Behältern gebaut hat. Sie erkannte Zutaten und deren Qualität mit KI.",
            "Eine Weboberfläche und eine Android-App zeigten den Zustand jedes Artikels mit Nährwertangaben und schlugen Rezepte mit den vorhandenen Zutaten vor. Registrierte Nutzer wurden benachrichtigt, bevor Lebensmittel verdarben. Das Projekt belegte den zweiten Platz in der Nokia-Innovationskampagne i-invent.",
          ],
        },
      },
      {
        id: "pub-surveillance",
        category: "publications",
        org: "IJARCCE · 2019",
        image: "pic11.jpg",
        alt: { en: "Publication certificate", de: "Publikationsurkunde" },
        title: "Stationed Automotive’s Surveillance of Streets for Smart City",
        link: "https://doi.org/10.17148/IJARCCE.2019.8507",
        summary: { en: "Using existing city CCTV and ALPR to manage no-parking violations.", de: "Bestehende Videoüberwachung und Kennzeichenerkennung gegen Parkverstöße nutzen." },
        body: {
          en: [
            "Cars parked in no-parking zones are a major cause of congestion, and police patrols that inspect and tow them waste time and fuel. Many parts of a city already have CCTV cameras that could locate these vehicles instead.",
            "Deep-learning object detection finds the cars, and an automatic licence-plate recognition (ALPR) system reads the plate to look up the owner in the transport authority database. The owner is warned by message. If the car is still there, a fine is issued and a ticket is registered at the nearest police station, identified from the camera’s location. If the car is still not moved after a second warning, towing begins. A dashboard at the police station lists the detected vehicles. The system reduces the burden on traffic authorities and cuts congestion and pollution.",
          ],
          de: [
            "Autos im Halteverbot sind eine Hauptursache für Staus, und Polizeistreifen, die sie kontrollieren und abschleppen, kosten Zeit und Kraftstoff. Viele Stadtteile verfügen bereits über Überwachungskameras, mit denen sich diese Fahrzeuge stattdessen finden lassen.",
            "Deep-Learning-Objekterkennung findet die Fahrzeuge, und ein System zur automatischen Kennzeichenerkennung (ALPR) liest das Kennzeichen, um den Halter in der Datenbank der Verkehrsbehörde zu ermitteln. Der Halter wird per Nachricht gewarnt. Steht das Auto weiterhin dort, wird ein Bußgeld verhängt und bei der nächstgelegenen Polizeistation, ermittelt aus dem Kamerastandort, ein Strafzettel erfasst. Wird das Auto auch nach der zweiten Warnung nicht bewegt, wird es abgeschleppt. Ein Dashboard in der Polizeistation listet die erkannten Fahrzeuge. Das System entlastet die Verkehrsbehörden und verringert Staus und Emissionen.",
          ],
        },
      },
      {
        id: "pub-noticeboard",
        category: "publications",
        org: "SSRG-IJECE · 2017",
        image: "pic13.jpg",
        alt: { en: "Publication certificate", de: "Publikationsurkunde" },
        title: "Voice over WiFi-Based Smart Wireless Notice Board",
        link: "https://doi.org/10.14445/23488549/IJECE-V4I6P102",
        summary: { en: "Low-cost Wi-Fi notices for classrooms on a Raspberry Pi.", de: "Kostengünstige WLAN-Aushänge für Hörsäle auf einem Raspberry Pi." },
        body: {
          en: [
            "Notice boards are still updated by hand in many places, which wastes paper, ink and time. We proposed a system that sends short notices over campus Wi-Fi so they reach students in their classrooms quickly.",
            "The system is low-cost and energy-efficient: a Raspberry Pi receives the notices and shows them on an LCD or terminal.",
          ],
          de: [
            "Schwarze Bretter werden vielerorts noch von Hand aktualisiert, was Papier, Tinte und Zeit verschwendet. Wir haben ein System vorgeschlagen, das kurze Mitteilungen über das Campus-WLAN sendet, damit sie Studierende schnell in ihren Hörsälen erreichen.",
            "Das System ist kostengünstig und energieeffizient: Ein Raspberry Pi empfängt die Mitteilungen und zeigt sie auf einem LCD oder Terminal an.",
          ],
        },
      },
      {
        id: "channel",
        category: "academic",
        org: "Darmstadt University of Applied Sciences",
        image: "pic14.jpg",
        alt: { en: "Chart of predicted channel quality", de: "Diagramm der vorhergesagten Kanalqualität" },
        title: { en: "Channel quality prediction with machine learning", de: "Vorhersage der Kanalqualität mit maschinellem Lernen" },
        summary: { en: "Switching networks before deep fading hits.", de: "Das Netz wechseln, bevor tiefes Fading eintritt." },
        tech: "Java, Python, Android Studio, Google Cloud",
        body: {
          en: [
            "This master’s project developed a machine-learning technique for predicting channel-quality measurements. Modern devices often have several wireless interfaces, such as 2G/3G/4G/5G and Wi-Fi.",
            "With intelligent transportation systems emerging and applications demanding more quality of service, a device needs to predict channel fading. With good prediction it can switch to a better connection before deep fading occurs and keep the quality of experience high.",
          ],
          de: [
            "In diesem Masterprojekt wurde ein Verfahren des maschinellen Lernens zur Vorhersage von Kanalqualitätsmessungen entwickelt. Moderne Endgeräte haben oft mehrere Funkschnittstellen wie 2G/3G/4G/5G und WLAN.",
            "Mit neuen intelligenten Verkehrssystemen und steigenden Anforderungen an die Dienstgüte muss ein Gerät Kanalschwund vorhersagen können. Mit einer guten Vorhersage kann es vor tiefem Fading auf eine bessere Verbindung wechseln und die Nutzungsqualität hoch halten.",
          ],
        },
      },
    ],
  },

  speaking: {
    kicker: { en: "Speaking & community", de: "Vorträge & Engagement" },
    title: { en: "Sharing what I learn", de: "Wissen weitergeben" },
    intro: {
      en: "I give talks and workshops on IoT, wireless systems and deep learning for engineering colleges and faculty development programmes, and speak at community and diplomatic events such as India@75 at the Consulate General of India in Frankfurt.",
      de: "Ich halte Vorträge und Workshops zu IoT, drahtlosen Systemen und Deep Learning an Ingenieurhochschulen und in Weiterbildungsprogrammen für Lehrende und spreche bei Community- und diplomatischen Veranstaltungen wie India@75 im indischen Generalkonsulat in Frankfurt.",
    },
    featured: {
      image: "h7.jpg",
      alt: { en: "Amogh Kashyap in conversation with Dr. Benesh Joseph at the Consulate General of India, Frankfurt", de: "Amogh Kashyap im Gespräch mit Dr. Benesh Joseph im indischen Generalkonsulat in Frankfurt" },
      label: { en: "Featured · Consulate General of India, Frankfurt", de: "Highlight · Generalkonsulat von Indien, Frankfurt" },
      title: "Some Roads Less Travelled",
      subtitle: { en: "Inaugural India@75 interactive session · Dr. Benesh Joseph", de: "Erste interaktive India@75-Gesprächsrunde · Dr. Benesh Joseph" },
      text: {
        en: "Invited speaker at the inaugural interactive session of the India@75 initiative, hosted by the Consulate General of India in Frankfurt. Alongside Dr. Benesh Joseph, who spoke about his life journey, I shared my own experiences of building a career in Germany and took questions from a live audience.",
        de: "Eingeladener Sprecher bei der ersten interaktiven Gesprächsrunde der India@75-Initiative im indischen Generalkonsulat in Frankfurt. Neben Dr. Benesh Joseph, der über seinen Lebensweg sprach, habe ich von meinem beruflichen Weg in Deutschland erzählt und Fragen aus dem Publikum beantwortet.",
      },
    },
    talks: [
      {
        id: "talk-cellular",
        kind: { en: "Talk", de: "Vortrag" },
        title: { en: "Cellular IoT", de: "Cellular IoT" },
        venue: { en: "B.M.S College of Engineering, Dept. of Electronics & Communication, Bengaluru", de: "B.M.S College of Engineering, Fachbereich Elektronik & Kommunikation, Bengaluru" },
        date: { en: "18 June 2019", de: "18. Juni 2019" },
        image: "pic32.jpg",
        detailImage: "pic37.jpg",
        alt: { en: "Recognition from B.M.S College of Engineering for the Cellular IoT talk", de: "Anerkennung des B.M.S College of Engineering für den Vortrag zu Cellular IoT" },
        text: {
          en: "A talk for students of my own alma mater on cellular IoT technologies, recognised by the Head of the Department.",
          de: "Ein Vortrag für Studierende meiner eigenen Hochschule über Cellular-IoT-Technologien, gewürdigt von der Fachbereichsleitung.",
        },
      },
      {
        id: "talk-dsce",
        kind: { en: "Talk · Faculty development programme", de: "Vortrag · Weiterbildung für Lehrende" },
        title: { en: "IoT and its applications", de: "IoT und seine Anwendungen" },
        venue: { en: "Dayananda Sagar College of Engineering, Bengaluru", de: "Dayananda Sagar College of Engineering, Bengaluru" },
        date: { en: "August 2018", de: "August 2018" },
        image: "pic33.jpg",
        detailImage: "pic34.jpg",
        alt: { en: "Recognition from Dayananda Sagar College of Engineering", de: "Anerkennung des Dayananda Sagar College of Engineering" },
        text: {
          en: "A session in the six-day faculty development programme “IoT & its Applications”, recognised by the department.",
          de: "Ein Beitrag im sechstägigen Weiterbildungsprogramm für Lehrende „IoT & its Applications“, gewürdigt vom Fachbereich.",
        },
      },
      {
        id: "talk-fisat",
        kind: { en: "Talk · Faculty development programme", de: "Vortrag · Weiterbildung für Lehrende" },
        title: { en: "Introduction to IoT", de: "Einführung in IoT" },
        venue: { en: "Federal Institute of Science and Technology (FISAT), Angamaly, Kerala", de: "Federal Institute of Science and Technology (FISAT), Angamaly, Kerala" },
        date: { en: "July 2018", de: "Juli 2018" },
        image: "pic19.jpg",
        detailImage: "pic22.jpg",
        alt: { en: "Certificate of recognition from FISAT for the talk Introduction to IoT", de: "Anerkennungsurkunde des FISAT für den Vortrag „Introduction to IoT“" },
        text: {
          en: "Invited talk in the five-day faculty development programme “Robotics and IoT – A Promise to the Modern Era”, recognised with a certificate.",
          de: "Eingeladener Vortrag im fünftägigen Weiterbildungsprogramm für Lehrende „Robotics and IoT – A Promise to the Modern Era“, gewürdigt mit einer Urkunde.",
        },
      },
      {
        id: "talk-alvas",
        kind: { en: "Talk", de: "Vortrag" },
        title: { en: "IoT and an introduction to deep learning", de: "IoT und eine Einführung in Deep Learning" },
        venue: { en: "Alva’s Institute of Engineering and Technology, Dept. of Electronics & Communication", de: "Alva’s Institute of Engineering and Technology, Fachbereich Elektronik & Kommunikation" },
        image: "pic30.png",
        detailImage: "pic31.png",
        alt: { en: "Large student audience during the talk at Alva’s Institute of Engineering and Technology", de: "Großes studentisches Publikum beim Vortrag am Alva’s Institute of Engineering and Technology" },
        text: {
          en: "A talk for a full hall of engineering students, connecting IoT systems with the first steps into deep learning.",
          de: "Ein Vortrag vor einem vollen Saal mit Ingenieurstudierenden, der IoT-Systeme mit den ersten Schritten in Deep Learning verbindet.",
        },
      },
      {
        id: "talk-wsn",
        kind: { en: "Talk", de: "Vortrag" },
        title: { en: "Wireless sensor networks and IoT", de: "Drahtlose Sensornetze und IoT" },
        image: "pic18.jpg",
        detailImage: "pic21.jpg",
        alt: { en: "Group photo after the talk on wireless sensor networks and IoT", de: "Gruppenfoto nach dem Vortrag über drahtlose Sensornetze und IoT" },
        text: {
          en: "A technical talk on how wireless sensor networks form the foundation of IoT systems.",
          de: "Ein Fachvortrag darüber, wie drahtlose Sensornetze die Grundlage von IoT-Systemen bilden.",
        },
      },
      {
        id: "workshop-rpi",
        kind: { en: "Workshop", de: "Workshop" },
        title: { en: "Raspberry Pi and IoT", de: "Raspberry Pi und IoT" },
        image: "pic17.jpg",
        detailImage: "pic20.jpg",
        alt: { en: "Students working on Raspberry Pi projects in a computer lab", de: "Studierende arbeiten im Computerraum an Raspberry-Pi-Projekten" },
        text: {
          en: "A hands-on workshop where students built their first IoT prototypes on the Raspberry Pi.",
          de: "Ein praktischer Workshop, in dem Studierende ihre ersten IoT-Prototypen auf dem Raspberry Pi gebaut haben.",
        },
      },
    ],
  },

  credentials: {
    kicker: { en: "Credentials", de: "Qualifikationen" },
    title: { en: "Education, recognition & publications", de: "Ausbildung, Auszeichnungen & Publikationen" },
    educationTitle: { en: "Education", de: "Ausbildung" },
    education: [
      {
        degree: { en: "Master of Science, Electrical Engineering and Information Technology (international programme)", de: "Master of Science, Elektrotechnik und Informationstechnik (internationaler Studiengang)" },
        school: { en: "Darmstadt University of Applied Sciences, Germany", de: "Hochschule Darmstadt, Deutschland" },
        dates: "09/2019 – 07/2021",
      },
      {
        degree: { en: "Bachelor of Engineering, Electronics and Communication", de: "Bachelor of Engineering, Elektronik und Kommunikationstechnik" },
        school: { en: "B.M.S College of Engineering, Bengaluru, India", de: "B.M.S College of Engineering, Bengaluru, Indien" },
        dates: "08/2013 – 05/2017",
      },
    ],
    achievementsTitle: { en: "Recognition", de: "Auszeichnungen" },
    achievements: [
      { org: "Volkswagen", text: { en: "DBT platform nominated for a Volkswagen Group production innovation award", de: "DBT-Plattform für einen Innovationspreis für die Produktion im Volkswagen Konzern nominiert" } },
      { org: "Volkswagen", text: { en: "€1.2M annual business value: Smart Car Body AI platform (2024)", de: "1,2 Mio. € jährlicher Geschäftswert: KI-Plattform Smart Car Body (2024)" } },
      { org: "Nokia", text: { en: "UAE Drones for Good Award, international category (US $1M prize), won by the Nokia team for distributed CNN rescue detection (2018)", de: "UAE Drones for Good Award, internationale Kategorie (1 Mio. US-$), gewonnen vom Nokia-Team für die verteilte CNN-Rettungserkennung (2018)" } },
      { org: "Nokia", text: { en: "Demonstrated a telepresence robot at the 5G India Conference (2018)", de: "Vorführung eines Telepräsenzroboters auf der 5G India Conference (2018)" } },
      { org: "Nokia", text: { en: "Runner-up, i-invent innovation campaign · Finalist, Intra-Nokia Hackathon", de: "Zweiter Platz, Innovationskampagne i-invent · Finalist, Intra-Nokia-Hackathon" } },
    ],
    certificationsTitle: { en: "Certifications", de: "Zertifizierungen" },
    certifications: [
      { name: "AWS Certified Solutions Architect – Associate", year: "2024", href: "https://www.credly.com/badges/b481c39a-8a38-4203-98c9-1f2522e23e25", verify: { en: "Verify on Credly", de: "Bei Credly prüfen" } },
      { name: "iSAQB Certified Professional for Software Architecture – Foundation Level", year: "2024", href: "https://www.certible.com/verify/0b210cab6cef14e481364f75d7bd770f/", verify: { en: "Verify on Certible", de: "Bei Certible prüfen" } },
    ],
    publicationsTitle: { en: "Publications", de: "Publikationen" },
    publications: [
      {
        citation: "Amogh H Kashyap et al. (2019). “Stationed Automotive’s Surveillance of Streets for Smart City.” International Journal of Advanced Research in Computer and Communication Engineering 8(5).",
        doi: "10.17148/IJARCCE.2019.8507",
      },
      {
        citation: "Suma M N, Amogh H Kashyap, Kajal D and Sunain A Palekar (2017). “Voice over WiFi-Based Smart Wireless Notice Board.” SSRG International Journal of Electronics and Communication Engineering 4(6), 4–6.",
        doi: "10.14445/23488549/IJECE-V4I6P102",
      },
    ],
    languagesTitle: { en: "Languages", de: "Sprachen" },
    languages: { en: "English, German, Kannada, Hindi", de: "Englisch, Deutsch, Kannada, Hindi" },
  },

  life: {
    kicker: { en: "Life outside work", de: "Abseits der Arbeit" },
    title: { en: "Music, endurance and community", de: "Musik, Ausdauer und Gemeinschaft" },
    intro: {
      en: "Away from architecture diagrams I play the violin and flute, train for triathlons, ride, hike and play football. I also volunteer for social causes. The discipline of an endurance race and the listening of an ensemble both show up in how I lead teams.",
      de: "Abseits von Architekturdiagrammen spiele ich Geige und Flöte, trainiere für Triathlons, fahre Rad, wandere und spiele Fußball. Außerdem engagiere ich mich ehrenamtlich. Die Disziplin eines Ausdauerrennens und das Zuhören im Ensemble prägen beide, wie ich Teams führe.",
    },
    feature: {
      image: "about-pic.jpg",
      alt: { en: "Amogh crossing the finish line of an IRONMAN 5150 triathlon with fists raised", de: "Amogh überquert mit erhobenen Fäusten die Ziellinie eines IRONMAN-5150-Triathlons" },
      caption: { en: "Finishing an IRONMAN 5150 triathlon.", de: "Im Ziel eines IRONMAN-5150-Triathlons." },
    },
    gallery: [
      { image: "h1.jpg", alt: { en: "Amogh playing the violin", de: "Amogh spielt Geige" }, caption: { en: "Violin performance", de: "Geigenauftritt" } },
      { image: "h2.jpg", alt: { en: "Amogh playing the flute", de: "Amogh spielt Flöte" }, caption: { en: "Flute", de: "Flöte" } },
      { image: "h4.jpg", alt: { en: "Amogh performing on the flute", de: "Amogh tritt mit der Flöte auf" }, caption: { en: "Flute performance", de: "Flötenauftritt" } },
      { image: "h3.jpg", alt: { en: "Amogh playing football", de: "Amogh spielt Fußball" }, caption: { en: "Football", de: "Fußball" } },
      { image: "h5.jpg", alt: { en: "Amogh on a road bike", de: "Amogh auf dem Rennrad" }, caption: { en: "Road cycling", de: "Rennradfahren" } },
      { image: "h6.jpg", alt: { en: "Amogh trekking in the mountains", de: "Amogh beim Wandern in den Bergen" }, caption: { en: "Mountain trekking", de: "Bergwandern" } },
    ],
  },

  testimonials: {
    kicker: { en: "Testimonials", de: "Empfehlungen" },
    title: { en: "What people say", de: "Was andere sagen" },
    items: [
      {
        name: "Sudheendra Holla Karkada",
        role: { en: "R&D Manager, Nokia Innovation Steering", de: "R&D Manager, Nokia Innovation Steering" },
        image: "b1.jpg",
        href: "https://www.linkedin.com/in/sudheendra-holla-08a5bb1/",
        quote: {
          en: "Amogh had been working in my team for 2 years before he left the company recently to pursue higher studies. Amogh was recognized as a multi-talented personality in the team with a passion to learn, innovate and deliver the results. He took active interest in various innovation challenges in Nokia with great success in technology domains spanning Telecommunication, Robotics, Video Analytics etc. Overall Amogh is always a great asset to the team being a wonderful team player with tremendous potential and I wish him all the best for his future endeavors!",
          de: "Amogh hat zwei Jahre in meinem Team gearbeitet, bevor er das Unternehmen kürzlich für ein weiterführendes Studium verlassen hat. Im Team galt er als vielseitig begabte Persönlichkeit mit Leidenschaft fürs Lernen, Innovieren und Liefern von Ergebnissen. Er hat sich aktiv und mit großem Erfolg an verschiedenen Innovationswettbewerben bei Nokia beteiligt, in Technologiefeldern von Telekommunikation über Robotik bis Videoanalyse. Insgesamt ist Amogh als großartiger Teamplayer mit enormem Potenzial immer eine Bereicherung für das Team, und ich wünsche ihm für seine Zukunft alles Gute!",
        },
      },
      {
        name: "Manjunath Shetty H",
        role: { en: "Staff Software Engineer, Confluent", de: "Staff Software Engineer, Confluent" },
        image: "b2.jpg",
        href: "https://www.linkedin.com/in/shettyh/",
        quote: {
          en: "It was wonderful to work with Amogh at Nokia, who is self-motivated and a good team player. He constantly demonstrated eagerness to learn new technologies and apply it in day-to-day work. His knowledge on both Hardware and Software including AI/ML is rare and highly appreciated. Amogh would be a true asset for any positions requiring skills of Backend development or AI/ML and comes with my recommendation.",
          de: "Es war großartig, mit Amogh bei Nokia zusammenzuarbeiten. Er ist selbstmotiviert und ein guter Teamplayer. Er hat stets den Willen gezeigt, neue Technologien zu lernen und im Arbeitsalltag anzuwenden. Sein Wissen über Hardware und Software einschließlich KI/ML ist selten und wird sehr geschätzt. Amogh wäre eine echte Bereicherung für jede Position, die Kenntnisse in Backend-Entwicklung oder KI/ML erfordert, und hat meine Empfehlung.",
        },
      },
      {
        name: "Dr. Sudhindra K R",
        role: { en: "Professor, B.M.S College of Engineering", de: "Professor, B.M.S College of Engineering" },
        image: "b3.jpg",
        href: "https://bmsce.ac.in/home/facultyProfile/91/Dr-Sudhindra-K-R",
        quote: {
          en: "I have known Amogh since 2013 as an undergraduate student. I was able to gauge a strong vibe of curiosity in his mind and thirst of knowledge has always been the hallmark of his personality. He relentlessly updated his technical knowledge by attending several talks and lecture series on wireless communication, thus revealing his learning interests in his chosen field. Personally, he is sincere towards his work, disciplined and has good ethics. He is very good in both spoken and written communication.",
          de: "Ich kenne Amogh seit 2013 als Bachelorstudenten. Ich konnte bei ihm eine starke Neugier spüren, und Wissensdurst war immer das Markenzeichen seiner Persönlichkeit. Unermüdlich hat er sein technisches Wissen in zahlreichen Vorträgen und Vorlesungsreihen über drahtlose Kommunikation erweitert und so sein Interesse an seinem Fachgebiet gezeigt. Persönlich ist er gewissenhaft, diszipliniert und hat eine gute Arbeitsethik. Er kommuniziert mündlich wie schriftlich sehr gut.",
        },
      },
    ],
  },

  ask: {
    kicker: { en: "Ask about me", de: "Frag nach mir" },
    title: { en: "Short on time? Ask my AI assistant", de: "Wenig Zeit? Frag meinen KI-Assistenten" },
    text: {
      en: "It knows everything on this page and nothing more. It answers in seconds and tells you when it doesn’t know. I built it with the same guardrails I bring to teams.",
      de: "Er kennt alles auf dieser Seite und nichts darüber hinaus. Er antwortet in Sekunden und sagt ehrlich, wenn er etwas nicht weiß. Gebaut mit denselben Leitplanken, die ich in Teams einbringe.",
    },
    privacy: {
      en: "Please don’t share personal data in your questions.",
      de: "Bitte teile in deinen Fragen keine personenbezogenen Daten.",
    },
    greeting: {
      en: "Hi! Ask me anything about Amogh’s experience, projects or skills.",
      de: "Hallo! Frag mich alles zu Amoghs Erfahrung, Projekten oder Fähigkeiten.",
    },
    salaryRefusal: {
      en: "I don't share salary or compensation information. Please contact Amogh directly.",
      de: "Ich teile keine Informationen zu Gehalt oder Vergütung. Bitte kontaktiere Amogh direkt.",
    },
    suggestions: [
      {
        question: { en: "What does Amogh do at Volkswagen?", de: "Was macht Amogh bei Volkswagen?" },
        answer: {
          en: "Amogh is a Solutions Architect and Product Owner at Volkswagen. He leads the consolidation of three legacy body-shop databases into one AWS platform serving 12 manufacturing plants and coordinates a team of 7–10 engineers across two vendors.",
          de: "Amogh ist Solutions Architect und Product Owner bei Volkswagen. Er leitet die Zusammenführung von drei Karosseriebau-Datenbanken zu einer AWS-Plattform für 12 Werke und koordiniert 7–10 Entwickler aus zwei Dienstleisterfirmen.",
        },
      },
      {
        question: { en: "How does he use AI in delivery?", de: "Wie nutzt er KI in der Softwarelieferung?" },
        answer: {
          en: "Amogh helps engineering teams use AI safely and consistently. He defines guardrails and uses agent skills, plugins, and workflow automation to make AI-assisted delivery repeatable. His focus is enabling teams rather than training models.",
          de: "Amogh hilft Entwicklungsteams, KI sicher und einheitlich einzusetzen. Er definiert Leitplanken und nutzt Agent-Skills, Plugins und Automatisierung, um KI-gestützte Softwarelieferung wiederholbar zu machen. Sein Fokus liegt darauf, Teams zu befähigen, nicht darauf, Modelle zu trainieren.",
        },
      },
      {
        question: { en: "What is his biggest measurable impact?", de: "Was ist sein größter messbarer Erfolg?" },
        answer: {
          en: "As Product Owner for Volkswagen’s Smart Car Body AI platform, Amogh helped deliver €1.2M in annual business value by speeding up error detection and improving dimensional precision in car body production.",
          de: "Als Product Owner der KI-Plattform Smart Car Body bei Volkswagen trug Amogh zu einem jährlichen Geschäftswert von 1,2 Mio. € bei. Die Plattform beschleunigte die Fehlererkennung und verbesserte die Maßgenauigkeit im Karosseriebau.",
        },
      },
    ],
    label: { en: "Your question", de: "Deine Frage" },
    placeholder: { en: "e.g. Has he led teams?", de: "z. B. Hat er Teams geführt?" },
    submit: { en: "Ask", de: "Fragen" },
    you: { en: "You", de: "Du" },
    bot: { en: "Assistant", de: "Assistent" },
    thinking: { en: "Thinking…", de: "Denke nach…" },
    errors: {
      busy: { en: "Lots of questions right now. Please try again in a minute.", de: "Gerade kommen viele Fragen. Bitte versuch es in einer Minute erneut." },
      unavailable: { en: "The assistant is offline at the moment. Please use the contact form below.", de: "Der Assistent ist gerade offline. Bitte nutze das Kontaktformular unten." },
      generic: { en: "Something went wrong. Please try again or use the contact form.", de: "Etwas ist schiefgelaufen. Bitte versuch es erneut oder nutze das Kontaktformular." },
    },
    noscript: { en: "The assistant needs JavaScript. You can still reach me through the contact form.", de: "Der Assistent benötigt JavaScript. Über das Kontaktformular erreichst du mich trotzdem." },
  },

  contact: {
    kicker: { en: "Contact", de: "Kontakt" },
    title: { en: "Let’s talk", de: "Lass uns sprechen" },
    text: {
      en: "For projects, ideas, collaborations or anything else, don’t hesitate to get in touch. Or just drop by and say hello. Coffee or beer is on me :)",
      de: "Ob Projekte, Ideen, Zusammenarbeit oder etwas ganz anderes: Melde dich gern. Oder komm einfach vorbei und sag Hallo. Kaffee oder Bier geht auf mich :)",
    },
    image: "pic35.png",
    imageAlt: { en: "Illustration: the journey continues", de: "Illustration: Die Reise geht weiter" },
    labels: {
      email: { en: "Email", de: "E-Mail" },
      phone: { en: "Phone", de: "Telefon" },
      location: { en: "Based in", de: "Wohnort" },
    },
    form: {
      name: { en: "contact-en", de: "contact-de" },
      title: { en: "Send me a message", de: "Schreib mir eine Nachricht" },
      fullName: { en: "Your name", de: "Dein Name" },
      email: { en: "Your email", de: "Deine E-Mail-Adresse" },
      company: { en: "Company (optional)", de: "Unternehmen (optional)" },
      message: { en: "Message", de: "Nachricht" },
      honeypot: { en: "Leave this field empty", de: "Dieses Feld bitte leer lassen" },
      submit: { en: "Send message", de: "Nachricht senden" },
      success: { en: "/?sent=1#contact", de: "/de/?sent=1#contact" },
      thanks: { en: "Thank you! Your message is on its way. I’ll get back to you soon.", de: "Danke! Deine Nachricht ist unterwegs. Ich melde mich bald." },
    },
  },
};
