export type Language = 'es' | 'en';
export type ThemeMode = 'dark' | 'color';

export type SkillCategoryId =
  | 'spotlight'
  | 'ai'
  | 'cloud'
  | 'backend'
  | 'frontend'
  | 'methodologies';

export interface SkillItem {
  id: string;
  name: string;
  shortLabel: string;
  category: Exclude<SkillCategoryId, 'spotlight'>;
  spotlight?: boolean;
  level: number; // 1 to 100
  tag: { es: string; en: string };
  summary: { es: string; en: string };
  appliedIn: { es: string[]; en: string[] };
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: { es: string; en: string };
  period: { es: string; en: string };
  location: { es: string; en: string };
  current?: boolean;
  summary: { es: string; en: string };
  highlights: {
    title?: { es: string; en: string };
    text: { es: string; en: string };
  }[];
  stack: string[];
  link?: string;
  linkLabel?: { es: string; en: string };
  imageKey?: 'imfur' | 'afecci';
}

export interface ProjectItem {
  id: string;
  title: { es: string; en: string };
  category: { es: string; en: string };
  description: { es: string; en: string };
  stack: string[];
  link?: string;
  linkLabel?: { es: string; en: string };
  imageKey?: 'imfur' | 'afecci';
  accent: 'cyan' | 'violet' | 'amber' | 'emerald';
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  badgeTrack: string;
  badgeLevel: string;
  expiration: { es: string; en: string };
  url: string;
  accent: 'gold' | 'cyan' | 'rose';
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: { es: string; en: string };
  period: { es: string; en: string };
  badge: { es: string; en: string };
  current?: boolean;
}

export const PROFILE_CONTACT = {
  name: 'Edgar Delgadillo Cortez',
  phone: '+52 55 4878 5309',
  phoneHref: 'tel:+525548785309',
  email: 'edelgadillo112@gmail.com',
  linkedin: 'https://linkedin.com/in/edgar-delgadillo-cortez-a45b1823a',
  linkedinDisplay: 'linkedin.com/in/edgar-delgadillo-cortez',
  github: 'https://github.com/EdgarDelga',
  githubDisplay: 'github.com/EdgarDelga',
  website: 'https://portafolio-ed.web.app',
  cvPath: {
    es: '/cv/CV_EdgarDelgadilloCortez.pdf',
    en: '/cv/CV_EdgarDelgadilloCortez_ENG.pdf',
  },
  videoPath: {
    es: '/videos/CV_EdgarDelgadillo_ES.mp4',
    en: '/videos/CV_EdgarDelgadillo_EN.mp4',
  },
  videoPoster: '/videos/video-poster.jpg',
};

export const UI_COPY = {
  es: {
    docTitle: 'Edgar Delgadillo Cortez — Ingeniero Full-Stack & Especialista en IA',
    nav: {
      about: 'Sobre mí',
      skills: 'Habilidades',
      experience: 'Experiencia',
      projects: 'Proyectos',
      certifications: 'Certificaciones',
      education: 'Educación',
      contact: 'Contacto',
      downloadCv: 'Descargar CV',
    },
    theme: {
      dark: 'Oscuro',
      color: 'Color',
      switchToColor: 'Cambiar a modo color',
      switchToDark: 'Cambiar a modo oscuro',
    },
    hero: {
      availability: 'Consultor de Software e IA en Sinergy Solutions',
      greeting: 'Hola, soy',
      role: 'Ingeniero de Software Full-Stack & Especialista en IA',
      subtitle:
        'Diseño y construyo sistemas empresariales impulsados por LLMs, flujos de desarrollo agéntico, arquitecturas cloud seguras en OCI & Google Cloud e interfaces web modernas enfocadas en el usuario.',
      ctaPrimary: 'Explorar experiencia',
      ctaVideo: 'Ver Video CV (30s)',
      ctaRoulette: 'Girar ruleta de skills',
      ctaCv: 'Descargar CV (ES)',
      location: 'Zona Metropolitana del Valle de México',
      floatingBadgeTop: '3× Oracle Cloud 2025',
      floatingBadgeTopSub: 'GenAI • Data Science • AI',
      floatingBadgeBottom: 'AI & Full-Stack',
      floatingBadgeBottomSub: 'LLMs • OCI/OKE • React • Python',
    },
    videoCv: {
      eyebrow: 'VIDEO CV // 30 SEGUNDOS',
      title: 'Conoce mi perfil en menos de 30 segundos',
      subtitle:
        'Un resumen animado estilo sistemas con mi trayectoria en IA, nube, desarrollo full-stack y certificaciones Oracle Cloud.',
      playLabel: 'Reproducir Video CV',
      downloadLabel: 'Descargar MP4',
      esTab: 'Español (29s)',
      enTab: 'English (28s)',
    },
    metrics: [
      { value: '3+', label: 'Años construyendo software en producción' },
      { value: '3×', label: 'Certificaciones Oracle Cloud AI & Data 2025' },
      { value: 'Full-Stack', label: 'IA Agéntica, Cloud/K8s, Backend & UI' },
      { value: 'C1', label: 'Inglés avanzado y Español nativo' },
    ],
    about: {
      eyebrow: '01 / PERFIL E HISTORIA',
      title: 'Ingeniería con visión de producto y pasión creativa',
      whoTitle: '¿Quién soy?',
      whoSubtitle: 'Ingeniero de Software Full-Stack & Especialista en IA',
      whoP1:
        'Soy estudiante de Ingeniería en Computación en la FES Aragón (UNAM) y actualmente me desempeño como Consultor de Desarrollo de Software e IA en Sinergy Solutions. Destaco por mi liderazgo técnico, autonomía en la entrega bajo Scrum y eficiencia para resolver retos complejos bajo presión.',
      whoP2:
        'Me adapto con soltura a todo el ciclo de vida del software —desde arquitectura de sistemas con LLMs y despliegues seguros en Kubernetes/OCI, hasta APIs robustas en Python y Node.js e interfaces accesibles en React y TypeScript—, manteniendo siempre la curiosidad por aprender tecnologías que me hagan mejor ingeniero.',
      hobbiesTitle: 'Pasatiempos e inspiración',
      hobbiesSubtitle: 'Pasión por los videojuegos, el arte y la cultura',
      hobbiesP1:
        'Una gran pasión por los videojuegos fue el motor que me impulsó a estudiar Ingeniería en Computación, descubriendo que lo que más disfruto es diseñar experiencias digitales intuitivas, veloces y pensadas para el usuario final.',
      hobbiesP2Prefix:
        'Esa inquietud me llevó a crear plataformas reales como ',
      hobbiesP2Suffix:
        ', proyecto que desarrollé en su mayor parte y que fortaleció mis capacidades en desarrollo full-stack, diseño UX/UI, pasarelas de pago y gestión de proyectos.',
      principlesTitle: 'Cómo trabajo',
      principles: [
        'Sistemas asistidos por IA y flujos agénticos con calidad verificable',
        'Despliegues sin interrupciones, seguridad OWASP y código mantenible',
        'Diseño UX/UI intuitivo traducido con precisión de Figma a producción',
      ],
    },
    skills: {
      eyebrow: '02 / RULETA INTERACTIVA DE HABILIDADES',
      title: 'Explora mi stack girando la ruleta',
      subtitle:
        'Filtra por especialidad, gira la ruleta o selecciona cualquier sector para ver cómo aplico cada tecnología en proyectos reales.',
      spinButton: 'Girar ruleta',
      spinning: 'Girando...',
      randomTip: 'Haz clic en cualquier gajo o usa los controles',
      selectedLabel: 'Habilidad seleccionada',
      appliedInLabel: 'Aplicación práctica',
      proficiencyLabel: 'Dominio en producción',
      matrixTitle: 'Mapa completo de habilidades técnicas y metodologías',
      matrixHint: 'Haz clic en cualquier tecnología para enfocarla en la ruleta',
      categories: {
        spotlight: 'Destacadas',
        ai: 'IA, LLMs & Datos',
        cloud: 'Cloud, DevOps & Seguridad',
        backend: 'Backend & BD',
        frontend: 'Frontend & UX',
        methodologies: 'Metodologías',
      },
    },
    experience: {
      eyebrow: '03 / EXPERIENCIA PROFESIONAL',
      title: 'Trayectoria en ingeniería de software e IA',
      subtitle:
        'Desde sistemas sociales y plataformas de eventos en producción hasta consultoría de software con IA y automatización cloud empresarial.',
      currentBadge: 'Actualidad',
      zoomHint: 'Ampliar captura',
    },
    projects: {
      eyebrow: '04 / PROYECTOS DESTACADOS',
      title: 'Soluciones técnicas llevadas a producción',
      subtitle:
        'Selección de plataformas web, aplicaciones móviles nativas y herramientas interactivas diseñadas de extremo a extremo.',
      viewPreview: 'Ver vista previa',
    },
    certifications: {
      eyebrow: '05 / CERTIFICACIONES OFICIALES',
      title: 'Credenciales verificables en Oracle Cloud',
      subtitle:
        'Especialización certificada en Inteligencia Artificial Generativa, Ciencia de Datos y fundamentos de IA en la nube.',
      verifyButton: 'Verificar credencial',
      expiresLabel: 'Vigente hasta',
    },
    education: {
      eyebrow: '06 / EDUCACIÓN E IDIOMAS',
      title: 'Formación académica continua',
      subtitle:
        'Bases sólidas en ingeniería en computación por la UNAM complementadas con formación intensiva en desarrollo full-stack.',
      languagesTitle: 'Idiomas',
      spanish: 'Español',
      spanishLevel: 'Lengua Nativa',
      english: 'Inglés',
      englishLevel: 'Avanzado (C1)',
    },
    contact: {
      eyebrow: '07 / CONTACTO',
      title: '¿Construimos algo extraordinario juntos?',
      subtitle:
        'Abierto a colaborar en proyectos de ingeniería Full-Stack, soluciones con LLMs/IA agéntica, arquitectura cloud y consultoría técnica.',
      copyEmail: 'Copiar correo',
      copied: '¡Correo copiado!',
      sendEmail: 'Enviar correo',
      downloadEs: 'CV en Español (PDF)',
      downloadEn: 'CV in English (PDF)',
      phoneLabel: 'Teléfono',
      emailLabel: 'Correo electrónico',
      locationLabel: 'Ubicación',
      locationValue: 'Zona Metropolitana del Valle de México, México',
    },
    footer: {
      rights: 'Diseñado y desarrollado por Edgar Delgadillo Cortez.',
      backToTop: 'Volver arriba',
    },
  },
  en: {
    docTitle: 'Edgar Delgadillo Cortez — AI & Full-Stack Software Engineer',
    nav: {
      about: 'About',
      skills: 'Skills',
      experience: 'Experience',
      projects: 'Projects',
      certifications: 'Certifications',
      education: 'Education',
      contact: 'Contact',
      downloadCv: 'Download CV',
    },
    theme: {
      dark: 'Dark',
      color: 'Color',
      switchToColor: 'Switch to color mode',
      switchToDark: 'Switch to dark mode',
    },
    hero: {
      availability: 'Software & AI Consultant at Sinergy Solutions',
      greeting: "Hi, I'm",
      role: 'AI & Full-Stack Software Engineer',
      subtitle:
        'I architect and ship enterprise systems powered by LLMs, agentic development workflows, hardened cloud deployments on OCI & Google Cloud, and polished user-centered web applications.',
      ctaPrimary: 'Explore experience',
      ctaVideo: 'Watch Video CV (30s)',
      ctaRoulette: 'Spin skills roulette',
      ctaCv: 'Download CV (EN)',
      location: 'Mexico City Metropolitan Area, Mexico',
      floatingBadgeTop: '3× Oracle Cloud 2025',
      floatingBadgeTopSub: 'GenAI • Data Science • AI',
      floatingBadgeBottom: 'AI & Full-Stack',
      floatingBadgeBottomSub: 'LLMs • OCI/OKE • React • Python',
    },
    videoCv: {
      eyebrow: 'VIDEO CV // 30 SECONDS',
      title: 'Meet my engineering profile in under 30 seconds',
      subtitle:
        'A fast-paced animated systems summary covering my AI engineering, cloud architecture, full-stack projects, and Oracle Cloud credentials.',
      playLabel: 'Play Video CV',
      downloadLabel: 'Download MP4',
      esTab: 'Español (29s)',
      enTab: 'English (28s)',
    },
    metrics: [
      { value: '3+', label: 'Years shipping production software' },
      { value: '3×', label: 'Oracle Cloud AI & Data Certifications 2025' },
      { value: 'Full-Stack', label: 'Agentic AI, Cloud/K8s, Backend & UI' },
      { value: 'C1', label: 'Advanced English & Native Spanish' },
    ],
    about: {
      eyebrow: '01 / PROFILE & STORY',
      title: 'Engineering with product vision and creative craft',
      whoTitle: 'Who am I?',
      whoSubtitle: 'AI & Full-Stack Software Engineer',
      whoP1:
        'I am a Computer Engineering student at FES Aragón (UNAM) currently working as a Software & AI Development Consultant at Sinergy Solutions. I stand out for technical ownership, autonomous end-to-end delivery under Scrum, and sound decision-making under pressure.',
      whoP2:
        'I move seamlessly across the entire stack—from LLM architectures, custom AI agent skills, and zero-downtime Kubernetes/OCI pipelines to Python/Node.js APIs and accessible React/TypeScript interfaces—always eager to learn whatever makes me a sharper engineer.',
      hobbiesTitle: 'Hobbies & inspiration',
      hobbiesSubtitle: 'Passion for video games, art, and culture',
      hobbiesP1:
        'A lifelong passion for video games inspired me to pursue Computer Engineering, where I discovered how deeply I enjoy crafting intuitive, responsive digital experiences tailored to end users.',
      hobbiesP2Prefix:
        'That curiosity led me to build real-world platforms like ',
      hobbiesP2Suffix:
        ', which I engineered end to end—sharpening my expertise in full-stack architecture, UX/UI design, payment flows, and project execution.',
      principlesTitle: 'How I build',
      principles: [
        'AI-assisted systems & agentic workflows with verifiable code quality',
        'Zero-downtime deployments, OWASP security audits, and clean architecture',
        'Intuitive UX/UI translated faithfully from Figma wireframes to production',
      ],
    },
    skills: {
      eyebrow: '02 / INTERACTIVE SKILLS ROULETTE',
      title: 'Spin the wheel to explore my stack',
      subtitle:
        'Filter by domain, spin the roulette, or click any slice to see how I apply each technology in production environments.',
      spinButton: 'Spin wheel',
      spinning: 'Spinning...',
      randomTip: 'Click any slice directly or use the controls',
      selectedLabel: 'Selected skill',
      appliedInLabel: 'Applied in practice',
      proficiencyLabel: 'Production readiness',
      matrixTitle: 'Complete technical skills & methodologies map',
      matrixHint: 'Click any technology chip to focus it on the roulette',
      categories: {
        spotlight: 'Spotlight',
        ai: 'AI, LLMs & Data',
        cloud: 'Cloud, DevOps & Security',
        backend: 'Backend & DBs',
        frontend: 'Frontend & UX',
        methodologies: 'Methodologies',
      },
    },
    experience: {
      eyebrow: '03 / PROFESSIONAL EXPERIENCE',
      title: 'Software & AI engineering track record',
      subtitle:
        'From community monitoring systems and high-traffic event platforms to enterprise AI engineering and cloud automation.',
      currentBadge: 'Present',
      zoomHint: 'Expand preview',
    },
    projects: {
      eyebrow: '04 / FEATURED PROJECTS',
      title: 'Technical builds shipped to production',
      subtitle:
        'A curated selection of web platforms, native mobile apps, and interactive engineering showcases built end to end.',
      viewPreview: 'View preview',
    },
    certifications: {
      eyebrow: '05 / OFFICIAL CERTIFICATIONS',
      title: 'Verified Oracle Cloud credentials',
      subtitle:
        'Certified expertise across Generative AI, Data Science, and AI Foundations on Oracle Cloud Infrastructure.',
      verifyButton: 'Verify credential',
      expiresLabel: 'Valid through',
    },
    education: {
      eyebrow: '06 / EDUCATION & LANGUAGES',
      title: 'Academic foundation & continuous growth',
      subtitle:
        'Strong Computer Engineering foundations at UNAM complemented by intensive full-stack engineering training.',
      languagesTitle: 'Languages',
      spanish: 'Spanish',
      spanishLevel: 'Native Language',
      english: 'English',
      englishLevel: 'Advanced (C1)',
    },
    contact: {
      eyebrow: '07 / CONTACT',
      title: "Let's build something remarkable together",
      subtitle:
        'Open to collaborating on Full-Stack engineering, LLM & agentic AI systems, cloud automation, and technical consulting.',
      copyEmail: 'Copy email',
      copied: 'Email copied!',
      sendEmail: 'Send email',
      downloadEs: 'CV in Spanish (PDF)',
      downloadEn: 'CV in English (PDF)',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      locationLabel: 'Location',
      locationValue: 'Mexico City Metropolitan Area, Mexico',
    },
    footer: {
      rights: 'Designed & engineered by Edgar Delgadillo Cortez.',
      backToTop: 'Back to top',
    },
  },
} as const;

export const SKILLS_DATA: SkillItem[] = [
  // AI, LLMs & Data Science
  {
    id: 'openai-gpt',
    name: 'OpenAI GPT Models',
    shortLabel: 'OpenAI GPT',
    category: 'ai',
    spotlight: true,
    level: 94,
    tag: { es: 'IA Generativa & LLMs', en: 'Generative AI & LLMs' },
    summary: {
      es: 'Integración de modelos GPT en sistemas empresariales de extremo a extremo para automatización inteligente de flujos y asistencia operativa.',
      en: 'End-to-end integration of OpenAI GPT models into enterprise systems for intelligent workflow automation and operational assistance.',
    },
    appliedIn: {
      es: ['Sinergy Solutions', 'Flujos automatizados con LLMs', 'Ingeniería de prompts estructurada'],
      en: ['Sinergy Solutions', 'Automated LLM workflows', 'Structured prompt engineering'],
    },
  },
  {
    id: 'antigravity',
    name: 'Google Anti-Gravity (Agentic IDE)',
    shortLabel: 'Anti-Gravity',
    category: 'ai',
    spotlight: true,
    level: 95,
    tag: { es: 'Desarrollo Agéntico', en: 'Agentic Development' },
    summary: {
      es: 'Orquestación de flujos de desarrollo agéntico con skills dedicadas para aceleración de entregas, refactorización y aseguramiento de calidad.',
      en: 'Orchestrating agentic IDE workflows with custom skills to accelerate feature delivery, refactoring, and automated quality checks.',
    },
    appliedIn: {
      es: ['Skills personalizadas de UI/UX', 'Generación de pruebas unitarias', 'Auditorías asistidas por IA'],
      en: ['Custom UI/UX agent skills', 'Automated unit test generation', 'AI-assisted code audits'],
    },
  },
  {
    id: 'gemini-claude',
    name: 'Gemini & Claude',
    shortLabel: 'Gemini & Claude',
    category: 'ai',
    spotlight: false,
    level: 92,
    tag: { es: 'Modelos Multimodales', en: 'Multimodal LLMs' },
    summary: {
      es: 'Aprovechamiento de ecosistemas Gemini y Claude para análisis de código, generación de arquitectura, documentación técnica y análisis estático.',
      en: 'Leveraging Gemini and Claude ecosystems for architectural reasoning, code optimization, technical documentation, and static analysis.',
    },
    appliedIn: {
      es: ['Consultoría IA en Sinergy', 'Revisión de código asistida', 'Flujos multimodales'],
      en: ['AI Consulting at Sinergy', 'AI-assisted code reviews', 'Multimodal workflows'],
    },
  },
  {
    id: 'prompt-engineering',
    name: 'Ingeniería de Prompts / Prompt Engineering',
    shortLabel: 'Prompts',
    category: 'ai',
    level: 94,
    tag: { es: 'Diseño de Instrucciones', en: 'Instruction Design' },
    summary: {
      es: 'Diseño de prompts estructurados, deterministas y reutilizables para garantizar salidas consistentes en sistemas productivos.',
      en: 'Crafting structured, deterministic, reusable prompts to guarantee reliable outputs across production workflows.',
    },
    appliedIn: {
      es: ['Automatización empresarial', 'Estandarización de skills de IA'],
      en: ['Enterprise automation', 'Standardized AI agent skills'],
    },
  },
  {
    id: 'custom-ai-skills',
    name: 'Custom AI Agent Skills',
    shortLabel: 'AI Skills',
    category: 'ai',
    level: 93,
    tag: { es: 'Estandarización IA', en: 'AI Standardization' },
    summary: {
      es: 'Creación y estandarización de skills dedicadas para sistemas de diseño UI/UX, refactorización, optimización y testing automatizado.',
      en: 'Authoring dedicated AI agent skills for UI/UX design systems, refactoring, performance optimization, and automated testing.',
    },
    appliedIn: {
      es: ['Reducción de tiempos de revisión', 'Equipos de ingeniería ágil'],
      en: ['Reduced code review overhead', 'Agile engineering teams'],
    },
  },
  {
    id: 'vector-dbs',
    name: 'Vector Databases',
    shortLabel: 'Vector DBs',
    category: 'ai',
    level: 85,
    tag: { es: 'Búsqueda Semántica & RAG', en: 'Semantic Search & RAG' },
    summary: {
      es: 'Indexación de embeddings y recuperación semántica para enriquecer modelos de lenguaje con conocimiento contextual empresarial.',
      en: 'Embedding indexing and semantic retrieval to ground language models with domain-specific enterprise context.',
    },
    appliedIn: {
      es: ['Arquitecturas RAG', 'Certificación OCI Generative AI'],
      en: ['RAG architectures', 'OCI Generative AI Certification'],
    },
  },
  {
    id: 'ml-data-science',
    name: 'Neural Networks, Decision Trees & Pandas',
    shortLabel: 'ML & Pandas',
    category: 'ai',
    level: 84,
    tag: { es: 'Ciencia de Datos', en: 'Data Science' },
    summary: {
      es: 'Modelado con redes neuronales, árboles de decisión, minería de datos y procesamiento analítico con Pandas.',
      en: 'Modeling with neural networks, decision trees, data mining, and analytical pipelines using Pandas.',
    },
    appliedIn: {
      es: ['OCI Data Science Professional', 'Análisis y minería de datos'],
      en: ['OCI Data Science Professional', 'Data analysis & mining'],
    },
  },

  // Cloud, DevOps & Security
  {
    id: 'oci-oke',
    name: 'Oracle Cloud (OCI) & OKE (Kubernetes)',
    shortLabel: 'OCI & OKE',
    category: 'cloud',
    spotlight: true,
    level: 92,
    tag: { es: 'Infraestructura Cloud', en: 'Cloud Infrastructure' },
    summary: {
      es: 'Operación de clústeres Oracle Kubernetes Engine (OKE), despliegues seguros sin interrupciones y pipelines CI/CD con Oracle DevOps.',
      en: 'Operating Oracle Kubernetes Engine (OKE) clusters, zero-downtime hardened deployments, and automated Oracle DevOps CI/CD pipelines.',
    },
    appliedIn: {
      es: ['Sinergy Solutions', '3× Certificaciones Oracle Cloud 2025'],
      en: ['Sinergy Solutions', '3× Oracle Cloud 2025 Certifications'],
    },
  },
  {
    id: 'docker-cicd',
    name: 'Docker, CI/CD & Git',
    shortLabel: 'Docker & CI/CD',
    category: 'cloud',
    spotlight: true,
    level: 90,
    tag: { es: 'Contenedores & Automatización', en: 'Containers & Automation' },
    summary: {
      es: 'Contenerización reproducible de microservicios y APIs REST junto con pipelines automatizados de integración y despliegue continuo.',
      en: 'Reproducible containerization of REST APIs and services paired with automated continuous integration and deployment pipelines.',
    },
    appliedIn: {
      es: ['Sinergy Solutions (OCI/OKE)', 'IMFUR (Google Cloud Run)'],
      en: ['Sinergy Solutions (OCI/OKE)', 'IMFUR (Google Cloud Run)'],
    },
  },
  {
    id: 'owasp-security',
    name: 'OWASP Security Audits (AI-Assisted)',
    shortLabel: 'OWASP & Sec',
    category: 'cloud',
    spotlight: true,
    level: 88,
    tag: { es: 'Seguridad Aplicativa', en: 'Application Security' },
    summary: {
      es: 'Auditorías de seguridad y análisis de vulnerabilidades bajo estándares OWASP combinando buenas prácticas con análisis estático asistido por IA.',
      en: 'Vulnerability assessments and OWASP-aligned security audits combining hardening best practices with AI-driven static analysis.',
    },
    appliedIn: {
      es: ['Auditorías empresariales en Sinergy', 'Despliegues endurecidos (hardened)'],
      en: ['Enterprise audits at Sinergy', 'Hardened production deployments'],
    },
  },
  {
    id: 'gcp-firebase',
    name: 'Google Cloud & Firebase',
    shortLabel: 'GCP & Firebase',
    category: 'cloud',
    level: 91,
    tag: { es: 'Cloud Serverless', en: 'Serverless Cloud' },
    summary: {
      es: 'Despliegue de APIs en Cloud Run, autenticación de usuarios, bases en tiempo real con Firestore, Hosting y Google Analytics.',
      en: 'Deploying containerized APIs on Cloud Run, Firebase Authentication, real-time Firestore databases, Hosting, and Google Analytics.',
    },
    appliedIn: {
      es: ['IMFUR (Cloud Run + Firebase)', 'AFECCI A.C.', 'App Móvil Android'],
      en: ['IMFUR (Cloud Run + Firebase)', 'AFECCI A.C.', 'Android Cloud Mobile App'],
    },
  },
  {
    id: 'nginx-pm2',
    name: 'Nginx, PM2 & Oracle DevOps',
    shortLabel: 'Nginx & PM2',
    category: 'cloud',
    level: 88,
    tag: { es: 'Servidores & Proxy Inverso', en: 'Servers & Reverse Proxy' },
    summary: {
      es: 'Configuración de proxies inversos con Nginx, gestión de procesos en producción con PM2 y servidores Apache en entornos Linux y Windows.',
      en: 'Configuring Nginx reverse proxies, resilient production process management with PM2, and Apache servers across Linux and Windows.',
    },
    appliedIn: {
      es: ['Despliegues zero-downtime', 'Infraestructura productiva'],
      en: ['Zero-downtime deployments', 'Production infrastructure'],
    },
  },

  // Backend & Databases
  {
    id: 'python-fastapi',
    name: 'Python (FastAPI)',
    shortLabel: 'Python / FastAPI',
    category: 'backend',
    spotlight: true,
    level: 92,
    tag: { es: 'Backend de Alto Rendimiento', en: 'High-Performance Backend' },
    summary: {
      es: 'Desarrollo de APIs REST rápidas, tipadas y contenerizadas con FastAPI, además de servicios de automatización e IA en Python.',
      en: 'Building fast, strongly-typed containerized REST APIs with FastAPI alongside Python automation and AI services.',
    },
    appliedIn: {
      es: ['Sinergy Solutions', 'IMFUR (APIs de eventos y pagos)'],
      en: ['Sinergy Solutions', 'IMFUR (Events & payments APIs)'],
    },
  },
  {
    id: 'nodejs-express',
    name: 'Node.js (Express) & REST APIs',
    shortLabel: 'Node.js / Express',
    category: 'backend',
    spotlight: true,
    level: 92,
    tag: { es: 'Servicios Backend JS/TS', en: 'JS/TS Backend Services' },
    summary: {
      es: 'Arquitectura de lógica de negocio empresarial, módulos de Recursos Humanos y servicios REST escalables con Node.js y Express.',
      en: 'Architecting enterprise business logic, HR management modules, and scalable RESTful services with Node.js and Express.',
    },
    appliedIn: {
      es: ['Plataformas internas RRHH', 'IMFUR backend & webhooks'],
      en: ['Internal HR platforms', 'IMFUR backend & webhooks'],
    },
  },
  {
    id: 'databases',
    name: 'Oracle DB, MariaDB, MySQL & Firestore',
    shortLabel: 'SQL & NoSQL',
    category: 'backend',
    spotlight: true,
    level: 89,
    tag: { es: 'Bases de Datos', en: 'Databases' },
    summary: {
      es: 'Administración y modelado de bases de datos relacionales (Oracle Database, MariaDB, MySQL) y no relacionales en tiempo real (Firestore).',
      en: 'Administration and modeling of relational (Oracle Database, MariaDB, MySQL) and real-time NoSQL (Firestore) databases.',
    },
    appliedIn: {
      es: ['Sinergy Solutions', 'IMFUR', 'AFECCI A.C.'],
      en: ['Sinergy Solutions', 'IMFUR', 'AFECCI A.C.'],
    },
  },
  {
    id: 'kotlin-java-cpp',
    name: 'Kotlin, Java & C / C++',
    shortLabel: 'Kotlin / C++',
    category: 'backend',
    level: 84,
    tag: { es: 'Nativo & Sistemas', en: 'Native & Systems' },
    summary: {
      es: 'Desarrollo móvil nativo en Android (Kotlin, Jetpack Compose, Retrofit, Glide) y bases sólidas de algoritmos y estructuras de datos en Java y C/C++.',
      en: 'Native Android mobile development (Kotlin, Jetpack Compose, Retrofit, Glide) and strong algorithmic foundations in Java and C/C++.',
    },
    appliedIn: {
      es: ['Aplicación Móvil Conectada a la Nube', 'UNAM Ingeniería en Computación'],
      en: ['Cloud-Connected Mobile App', 'UNAM Computer Engineering'],
    },
  },
  {
    id: 'stripe-testing',
    name: 'Stripe & Automated Unit Testing',
    shortLabel: 'Stripe & Tests',
    category: 'backend',
    level: 88,
    tag: { es: 'Pagos & Calidad', en: 'Payments & Quality' },
    summary: {
      es: 'Integración de pasarelas de pago seguras con Stripe, generación automatizada de boletos QR/PDF y suites de pruebas unitarias automatizadas.',
      en: 'Secure Stripe checkout integrations, automated QR/PDF ticketing, and automated unit test suites for reliable releases.',
    },
    appliedIn: {
      es: ['IMFUR (Stripe + QRReact + React-PDF)', 'Sinergy (Automated Testing)'],
      en: ['IMFUR (Stripe + QRReact + React-PDF)', 'Sinergy (Automated Testing)'],
    },
  },

  // Frontend, Design & Product Demos
  {
    id: 'react-native',
    name: 'React & React Native',
    shortLabel: 'React / Native',
    category: 'frontend',
    spotlight: true,
    level: 95,
    tag: { es: 'UI Web & Móvil', en: 'Web & Mobile UI' },
    summary: {
      es: 'Construcción de aplicaciones web modernas, plataformas internas empresariales y vistas móviles multiplataforma centradas en rendimiento y experiencia.',
      en: 'Building modern web apps, internal enterprise dashboards, and cross-platform mobile views focused on speed and usability.',
    },
    appliedIn: {
      es: ['Sinergy Solutions', 'IMFUR (Web & React Native)', 'Portafolio Web'],
      en: ['Sinergy Solutions', 'IMFUR (Web & React Native)', 'Web Portfolio'],
    },
  },
  {
    id: 'typescript-js',
    name: 'TypeScript, JavaScript & Angular',
    shortLabel: 'TypeScript / JS',
    category: 'frontend',
    spotlight: true,
    level: 94,
    tag: { es: 'Lenguajes Frontend', en: 'Frontend Languages' },
    summary: {
      es: 'Código tipado, modular y escalable en TypeScript y JavaScript moderno, con experiencia también en Angular para aplicaciones empresariales.',
      en: 'Strongly typed, modular TypeScript and modern JavaScript engineering, plus experience with Angular for enterprise web applications.',
    },
    appliedIn: {
      es: ['Plataformas empresariales React/TS', 'Sistemas internos en Sinergy Solutions'],
      en: ['Enterprise React/TS platforms', 'Internal systems at Sinergy Solutions'],
    },
  },
  {
    id: 'css-tailwind-scss',
    name: 'HTML5, CSS3, SCSS, Tailwind & Bootstrap',
    shortLabel: 'CSS / Tailwind',
    category: 'frontend',
    level: 94,
    tag: { es: 'Sistemas de Diseño', en: 'Design Systems' },
    summary: {
      es: 'Maquetación responsiva, accesible y con micro-interacciones fluidas utilizando CSS moderno, SCSS, Tailwind CSS y sistemas de tokens.',
      en: 'Responsive, accessible styling and fluid micro-interactions using modern CSS, SCSS, Tailwind CSS, and semantic design tokens.',
    },
    appliedIn: {
      es: ['Sinergy Solutions', 'AFECCI A.C.', 'Sistemas de diseño UI/UX'],
      en: ['Sinergy Solutions', 'AFECCI A.C.', 'UI/UX design systems'],
    },
  },
  {
    id: 'figma-demos',
    name: 'UI/UX (Figma) & Product Demo Videos',
    shortLabel: 'Figma & Demos',
    category: 'frontend',
    level: 90,
    tag: { es: 'Diseño & Comunicación', en: 'Design & Storytelling' },
    summary: {
      es: 'Traducción fiel de prototipos de Figma a interfaces accesibles y producción de videos demo de producto para presentaciones ejecutivas a stakeholders.',
      en: 'Faithfully translating Figma wireframes into accessible UIs and producing executive product demo videos for stakeholder presentations.',
    },
    appliedIn: {
      es: ['Demos ejecutivos en Sinergy', 'Prototipos AFECCI e IMFUR'],
      en: ['Executive demos at Sinergy', 'AFECCI & IMFUR prototypes'],
    },
  },

  // Methodologies & Engineering Workflow
  {
    id: 'scrum-agile',
    name: 'Metodología Scrum & Entrega Ágil',
    shortLabel: 'Scrum & Agile',
    category: 'methodologies',
    spotlight: false,
    level: 93,
    tag: { es: 'Gestión Ágil', en: 'Agile Delivery' },
    summary: {
      es: 'Planificación de sprints, definición técnica de alcance y entrega continua orientada a valor de negocio.',
      en: 'Sprint planning, technical scoping, and continuous business-value delivery under Scrum ceremonies.',
    },
    appliedIn: {
      es: ['Sinergy Solutions', 'Equipos multidisciplinarios'],
      en: ['Sinergy Solutions', 'Cross-functional teams'],
    },
  },
  {
    id: 'autonomous-dev',
    name: 'Desarrollo Autónomo & Planificación Técnica',
    shortLabel: 'Autonomía',
    category: 'methodologies',
    level: 94,
    tag: { es: 'Ownership Técnico', en: 'Technical Ownership' },
    summary: {
      es: 'Capacidad demostrada para liderar la arquitectura, planificar el desarrollo y entregar funcionalidades completas de principio a fin.',
      en: 'Proven ownership to architect solutions, plan technical milestones, and ship end-to-end features autonomously.',
    },
    appliedIn: {
      es: ['Consultoría en Sinergy', 'Desarrollo integral de IMFUR'],
      en: ['Consulting at Sinergy', 'End-to-end delivery of IMFUR'],
    },
  },
  {
    id: 'devops-docs',
    name: 'Colaboración DevOps & Documentación Técnica',
    shortLabel: 'DevOps & Docs',
    category: 'methodologies',
    level: 90,
    tag: { es: 'Cultura de Ingeniería', en: 'Engineering Culture' },
    summary: {
      es: 'Flujos colaborativos con Git, documentación clara de arquitecturas y APIs, y trabajo coordinado entre desarrollo y operaciones.',
      en: 'Collaborative Git workflows, clear architecture and API documentation, and tight alignment between dev and operations.',
    },
    appliedIn: {
      es: ['Oracle DevOps & Git', 'Documentación de sistemas empresariales'],
      en: ['Oracle DevOps & Git', 'Enterprise system documentation'],
    },
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'sinergy',
    company: 'Sinergy Solutions',
    role: {
      es: 'Consultor de Desarrollo de Software e IA',
      en: 'Software & AI Development Consultant',
    },
    period: {
      es: 'Abril 2025 – Actualidad',
      en: 'April 2025 – Present',
    },
    location: {
      es: 'Ciudad de México / Híbrido',
      en: 'Mexico City / Hybrid',
    },
    current: true,
    summary: {
      es: 'Especializado en ingeniería de sistemas asistida por IA, automatización en la nube y plataformas empresariales internas para la mejora continua de procesos.',
      en: 'Specializing in AI-assisted system engineering, cloud automation, and internal enterprise platforms for continuous process improvement.',
    },
    highlights: [
      {
        title: {
          es: 'Sistemas con LLMs y Desarrollo Agéntico',
          en: 'LLM Systems & Agentic Development',
        },
        text: {
          es: 'Implementación de sistemas de extremo a extremo utilizando modelos GPT de OpenAI, Google Anti-Gravity (flujos agénticos), Gemini y Claude con ingeniería de prompts estructurada.',
          en: 'Engineered end-to-end systems leveraging OpenAI GPT models, Google Anti-Gravity (agentic IDE workflows), Gemini, and Claude with structured prompt engineering.',
        },
      },
      {
        title: {
          es: 'Skills Dedicadas de IA y Calidad de Código',
          en: 'Custom AI Agent Skills & Code Quality',
        },
        text: {
          es: 'Estandarización de skills personalizadas para sistemas de diseño UI/UX, refactorización, optimización y generación automatizada de pruebas unitarias, reduciendo tiempos de revisión.',
          en: 'Standardized dedicated AI skills across UI/UX design systems, refactoring, optimization, and automated unit testing, reducing manual code review overhead.',
        },
      },
      {
        title: {
          es: 'Sistemas Internos y Demos de Producto',
          en: 'Internal Enterprise Systems & Product Demos',
        },
        text: {
          es: 'Arquitectura full-stack de plataformas internas —incluyendo módulos de Recursos Humanos (RRHH) y lógica de negocio— con Node.js, Python y React (CSS, SCSS, Tailwind), además de videos demo para stakeholders.',
          en: 'Architected internal platforms—including HR management modules and core business logic—using Node.js, Python, and React (CSS, SCSS, Tailwind), plus executive product demo videos.',
        },
      },
      {
        title: {
          es: 'Despliegues Seguros y Automatización Cloud',
          en: 'Secure Cloud & Automated Deployments',
        },
        text: {
          es: 'Despliegues sin interrupciones y pipelines CI/CD automatizados en Oracle Cloud Infrastructure (OCI), Oracle Kubernetes Engine (OKE), Docker, Nginx, PM2, Git y Oracle DevOps.',
          en: 'Executed hardened, zero-downtime deployments and automated CI/CD pipelines across Oracle Cloud (OCI), OKE (Kubernetes), Docker, Nginx, PM2, Git, and Oracle DevOps.',
        },
      },
      {
        title: {
          es: 'Auditorías de Seguridad con IA y Bases de Datos',
          en: 'AI-Assisted Security Audits & Databases',
        },
        text: {
          es: 'Análisis de vulnerabilidades bajo estándares OWASP apoyado con análisis estático por IA, y administración de Oracle Database, MariaDB y MySQL.',
          en: 'Conducted OWASP-aligned vulnerability assessments with AI-driven static analysis while administering Oracle Database, MariaDB, and MySQL.',
        },
      },
      {
        title: {
          es: 'Entrega Ágil y Ejecución Autónoma',
          en: 'Agile Delivery & Autonomous Execution',
        },
        text: {
          es: 'Planificación técnica, definición de alcance y entrega autónoma de funcionalidades bajo metodología Scrum.',
          en: 'Owned sprint planning, technical scoping, and autonomous end-to-end delivery under Scrum methodology.',
        },
      },
    ],
    stack: [
      'OpenAI GPT',
      'Anti-Gravity',
      'Gemini & Claude',
      'OCI & OKE',
      'Docker',
      'React',
      'Node.js',
      'Python',
      'Oracle DB',
      'OWASP',
      'Scrum',
    ],
  },
  {
    id: 'imfur',
    company: 'IMFUR',
    role: {
      es: 'Desarrollador Web Full-Stack',
      en: 'Full-Stack Web Developer',
    },
    period: {
      es: 'Enero 2023 – Enero 2025',
      en: 'January 2023 – January 2025',
    },
    location: {
      es: 'Ciudad de México',
      en: 'Mexico City',
    },
    summary: {
      es: 'Diseño, desarrollo e implementación integral de una plataforma de reservación de eventos y convenciones para una agencia de marketing, con boletaje digital automatizado y pagos en línea.',
      en: 'Designed, built, and launched an end-to-end convention and event reservation platform for a marketing agency, supporting automated digital ticketing and online checkout.',
    },
    highlights: [
      {
        text: {
          es: 'Desarrollo de APIs REST contenerizadas con Docker en Python (FastAPI) y Node.js (Express), desplegadas en Google Cloud (Cloud Run) y servidores Apache.',
          en: 'Built containerized REST APIs using Python (FastAPI) and Node.js (Express) with Docker, deployed on Google Cloud (Cloud Run) and Apache web servers.',
        },
      },
      {
        text: {
          es: 'Integración de pasarela de pagos con Stripe y generación automatizada de boletos QR/PDF (QRReact, React-PDF) junto con vistas móviles multiplataforma en React Native.',
          en: 'Integrated Stripe payment processing and automated QR/PDF ticket generation (QRReact, React-PDF) alongside cross-platform mobile views in React Native.',
        },
      },
      {
        text: {
          es: 'Implementación de autenticación con Firebase, almacenamiento en Firestore, analítica de usuarios con Google Analytics y flujos colaborativos con Git en Linux y Windows.',
          en: 'Implemented Firebase authentication, Firestore storage, Google Analytics user metrics, and collaborative Git workflows across Linux and Windows.',
        },
      },
    ],
    stack: [
      'Python (FastAPI)',
      'Node.js (Express)',
      'React Native',
      'Docker',
      'Google Cloud Run',
      'Stripe',
      'QRReact / React-PDF',
      'Firebase',
      'Firestore',
      'Google Analytics',
    ],
    imageKey: 'imfur',
  },
  {
    id: 'afecci',
    company: 'AFECCI A.C.',
    role: {
      es: 'Desarrollador Web Full-Stack',
      en: 'Full-Stack Web Developer',
    },
    period: {
      es: 'Julio 2022 – Octubre 2022',
      en: 'July 2022 – October 2022',
    },
    location: {
      es: 'Ciudad de México',
      en: 'Mexico City',
    },
    summary: {
      es: 'Desarrollo de un sistema web responsivo de monitoreo y seguimiento para pacientes y jóvenes en situación vulnerable.',
      en: 'Developed a responsive patient monitoring and follow-up web system for vulnerable youth and children.',
    },
    highlights: [
      {
        text: {
          es: 'Traducción de prototipos de Figma a interfaces accesibles y responsivas con HTML5, CSS3 y Media Queries.',
          en: 'Translated Figma wireframes into accessible, responsive interfaces using HTML5, CSS3, and Media Queries.',
        },
      },
      {
        text: {
          es: 'Recolección estructurada de datos y procesamiento de hojas de cálculo con SheetJS, respaldado por MySQL, Firestore y Firebase Hosting.',
          en: 'Implemented structured data collection and spreadsheet parsing with SheetJS, backed by MySQL, Firestore, and Firebase Hosting.',
        },
      },
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Figma', 'SheetJS', 'MySQL', 'Firestore', 'Firebase Hosting'],
    imageKey: 'afecci',
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'enterprise-ai-platforms',
    title: {
      es: 'Plataformas Empresariales e IA Agéntica',
      en: 'Enterprise Platforms & Agentic AI Systems',
    },
    category: {
      es: 'IA + Cloud Enterprise',
      en: 'AI + Enterprise Cloud',
    },
    description: {
      es: 'Arquitectura y desarrollo full-stack de plataformas internas —incluyendo módulos de Recursos Humanos (RRHH)— con flujos asistidos por LLMs, skills personalizadas de IA, auditorías OWASP y despliegues zero-downtime en OCI/OKE.',
      en: 'Full-stack architecture and delivery of internal enterprise platforms—including HR management modules—with LLM-powered agentic workflows, custom AI skills, OWASP audits, and zero-downtime OCI/OKE deployments.',
    },
    stack: ['React', 'Node.js', 'Python', 'OpenAI / Gemini', 'OCI & OKE', 'Docker'],
    accent: 'cyan',
  },
  {
    id: 'android-cloud',
    title: {
      es: 'Aplicación Móvil Conectada a la Nube',
      en: 'Cloud-Connected Mobile Application',
    },
    category: {
      es: 'Android Nativo + Cloud',
      en: 'Native Android + Cloud',
    },
    description: {
      es: 'Aplicación nativa Android construida con arquitectura moderna, consumo de APIs REST, caché inteligente de imágenes, autenticación con Firebase y sincronización en tiempo real en Firestore.',
      en: 'Native Android application integrating RESTful API consumption, smart image caching (Glide), Firebase Authentication, and real-time Firestore synchronization.',
    },
    stack: ['Kotlin', 'Jetpack Compose', 'Retrofit', 'Glide', 'Firebase', 'Firestore'],
    link: 'https://github.com/EdgarDelga',
    linkLabel: { es: 'Ver repositorios en GitHub', en: 'Explore on GitHub' },
    accent: 'violet',
  },
  {
    id: 'imfur-project',
    title: {
      es: 'IMFUR — Plataforma de Eventos y Boletaje',
      en: 'IMFUR — Events & Ticketing Platform',
    },
    category: {
      es: 'Full-Stack + Pagos',
      en: 'Full-Stack + Payments',
    },
    description: {
      es: 'Plataforma completa para convenciones con pagos en línea vía Stripe, generación automática de boletos QR/PDF, APIs contenerizadas en Cloud Run y vistas en React Native.',
      en: 'End-to-end convention platform featuring Stripe checkout, automated QR/PDF ticket generation, containerized Cloud Run APIs, and React Native views.',
    },
    stack: ['FastAPI', 'Express', 'React Native', 'Docker', 'Stripe', 'Google Cloud'],
    imageKey: 'imfur',
    accent: 'amber',
  },
  {
    id: 'afecci-project',
    title: {
      es: 'AFECCI A.C. — Sistema de Monitoreo Social',
      en: 'AFECCI A.C. — Patient Monitoring System',
    },
    category: {
      es: 'Web Responsiva + Datos',
      en: 'Responsive Web + Data',
    },
    description: {
      es: 'Sistema web accesible para seguimiento de niños y jóvenes en situación vulnerable con exportación/procesamiento de hojas de cálculo mediante SheetJS y persistencia híbrida.',
      en: 'Accessible web system for monitoring vulnerable youth, featuring SheetJS spreadsheet parsing and hybrid MySQL/Firestore persistence.',
    },
    stack: ['HTML5/CSS3', 'JavaScript', 'SheetJS', 'Figma', 'MySQL', 'Firebase'],
    imageKey: 'afecci',
    accent: 'emerald',
  },
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    id: 'oci-ds-2025',
    title: 'Oracle Cloud Infrastructure 2025 Certified Data Science Professional',
    issuer: 'Oracle',
    badgeTrack: 'Data Science',
    badgeLevel: 'Professional',
    expiration: {
      es: '22 de octubre de 2027',
      en: 'October 22, 2027',
    },
    url: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=BA067E7E7E19CA799DF5AE392952479C1CE843586AC0AC7B327C1882D8BA4904',
    accent: 'gold',
  },
  {
    id: 'oci-genai-2025',
    title: 'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional',
    issuer: 'Oracle',
    badgeTrack: 'Generative AI',
    badgeLevel: 'Professional',
    expiration: {
      es: '03 de octubre de 2027',
      en: 'October 03, 2027',
    },
    url: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=154EA4479D9A3198C28C8DD2E9FC9562297D93929032C718FF7E0574ECCDA13C',
    accent: 'cyan',
  },
  {
    id: 'oci-ai-foundations-2025',
    title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
    issuer: 'Oracle',
    badgeTrack: 'AI Foundations',
    badgeLevel: 'Associate',
    expiration: {
      es: '04 de junio de 2027',
      en: 'June 04, 2027',
    },
    url: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=B8248AAF7BEB86947507BCAF8CAFCA6782130EC4FA5B87A857DDE64177D1C24D',
    accent: 'rose',
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: 'fes-aragon',
    institution: 'Facultad de Estudios Superiores Aragón | UNAM',
    degree: {
      es: 'Ingeniería en Computación',
      en: 'Computer Engineering (B.Eng.)',
    },
    period: {
      es: '2022 – Actualidad',
      en: '2022 – Present',
    },
    badge: {
      es: 'Licenciatura / Ingeniería',
      en: 'Undergraduate Degree',
    },
    current: true,
  },
  {
    id: 'launchx',
    institution: 'BootCamp Microsoft LaunchX',
    degree: {
      es: 'Desarrollo Frontend y Backend',
      en: 'Frontend and Backend Development',
    },
    period: {
      es: 'Junio 2022 – Septiembre 2022',
      en: 'June 2022 – September 2022',
    },
    badge: {
      es: 'Bootcamp Intensivo',
      en: 'Intensive Bootcamp',
    },
  },
  {
    id: 'cch-vallejo',
    institution: 'Carrera Técnica CCH Vallejo | UNAM',
    degree: {
      es: 'Técnico Especializado en Sistemas y Software',
      en: 'Specialized Systems and Software Technician',
    },
    period: {
      es: '2018 – 2021',
      en: '2018 – 2021',
    },
    badge: {
      es: 'Carrera Técnica',
      en: 'Technical Degree',
    },
  },
];

export const FULL_SKILLS_MATRIX: {
  category: Exclude<SkillCategoryId, 'spotlight'>;
  items: { label: string; skillId: string }[];
}[] = [
  {
    category: 'ai',
    items: [
      { label: 'OpenAI GPT Models', skillId: 'openai-gpt' },
      { label: 'Google Anti-Gravity (Agentic IDE)', skillId: 'antigravity' },
      { label: 'Gemini & Claude', skillId: 'gemini-claude' },
      { label: 'Prompt Engineering', skillId: 'prompt-engineering' },
      { label: 'Custom AI Agent Skills', skillId: 'custom-ai-skills' },
      { label: 'Vector Databases', skillId: 'vector-dbs' },
      { label: 'Neural Networks', skillId: 'ml-data-science' },
      { label: 'Decision Trees', skillId: 'ml-data-science' },
      { label: 'Pandas & Data Mining', skillId: 'ml-data-science' },
    ],
  },
  {
    category: 'cloud',
    items: [
      { label: 'Oracle Cloud (OCI)', skillId: 'oci-oke' },
      { label: 'OKE (Kubernetes)', skillId: 'oci-oke' },
      { label: 'Oracle DevOps', skillId: 'nginx-pm2' },
      { label: 'Hardened Secure Deployments', skillId: 'owasp-security' },
      { label: 'OWASP Security Audits (AI)', skillId: 'owasp-security' },
      { label: 'Google Cloud & Firebase', skillId: 'gcp-firebase' },
      { label: 'Docker', skillId: 'docker-cicd' },
      { label: 'Nginx & PM2', skillId: 'nginx-pm2' },
      { label: 'CI/CD & Git', skillId: 'docker-cicd' },
    ],
  },
  {
    category: 'backend',
    items: [
      { label: 'Python (FastAPI)', skillId: 'python-fastapi' },
      { label: 'Node.js (Express)', skillId: 'nodejs-express' },
      { label: 'REST APIs', skillId: 'nodejs-express' },
      { label: 'Automated Unit Testing', skillId: 'stripe-testing' },
      { label: 'Kotlin & Java', skillId: 'kotlin-java-cpp' },
      { label: 'C / C++', skillId: 'kotlin-java-cpp' },
      { label: 'Oracle Database', skillId: 'databases' },
      { label: 'MariaDB & MySQL', skillId: 'databases' },
      { label: 'Firestore', skillId: 'databases' },
      { label: 'Stripe', skillId: 'stripe-testing' },
    ],
  },
  {
    category: 'frontend',
    items: [
      { label: 'React & React Native', skillId: 'react-native' },
      { label: 'TypeScript & JavaScript', skillId: 'typescript-js' },
      { label: 'Angular', skillId: 'typescript-js' },
      { label: 'HTML5 & CSS3', skillId: 'css-tailwind-scss' },
      { label: 'SCSS & Tailwind CSS', skillId: 'css-tailwind-scss' },
      { label: 'Bootstrap', skillId: 'css-tailwind-scss' },
      { label: 'UI/UX (Figma)', skillId: 'figma-demos' },
      { label: 'Product Demo Videos', skillId: 'figma-demos' },
    ],
  },
  {
    category: 'methodologies',
    items: [
      { label: 'Scrum Methodology', skillId: 'scrum-agile' },
      { label: 'Autonomous Development', skillId: 'autonomous-dev' },
      { label: 'Development Planning', skillId: 'autonomous-dev' },
      { label: 'Agile Delivery', skillId: 'scrum-agile' },
      { label: 'DevOps Collaboration', skillId: 'devops-docs' },
      { label: 'Technical Documentation', skillId: 'devops-docs' },
    ],
  },
];
