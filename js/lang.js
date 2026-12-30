/**
 * Internationalization (i18n) Module — Full ES / EN Parity (V4)
 * Uses textContent strictly on leaf [data-i18n] elements (never destroys nested SVGs).
 */

export const translations = {
  es: {
    meta: {
      title: "Juan Miguel Chocce Puma | Business Intelligence & Commercial Analytics",
      description: "Portafolio de Juan Miguel Chocce Puma, Ingeniero de Sistemas especialista en Business Intelligence, Commercial Analytics y Data Science (SQL Server, Python, Power BI, Tableau) sobre +50M de registros en Perú y Ecuador.",
      cvHref: "assets/cv/Juan_Chocce_CV_ES.pdf"
    },
    a11y: {
      skipToContent: "Saltar al contenido principal",
      themeToDark: "Cambiar a modo oscuro",
      themeToLight: "Cambiar a modo claro",
      openMenu: "Abrir menú de navegación",
      closeMenu: "Cerrar menú de navegación",
      closeModal: "Cerrar caso técnico",
      prevSlide: "Captura anterior",
      nextSlide: "Captura siguiente"
    },
    nav: {
      brand: "JUAN CHOCCE",
      brandSub: "BI · Analytics",
      projects: "Proyectos",
      experience: "Trayectoria",
      stack: "Stack",
      contact: "Contacto"
    },
    hero: {
      eyebrow: "LIMA, PERÚ · REMOTO / HÍBRIDO",
      name: "Juan Miguel Chocce Puma",
      role: "Ingeniero de Sistemas · Business Intelligence & Commercial Analytics",
      valueProp: "Más de 4 años diseñando modelos dimensionales, pipelines ETL y analítica comercial en entornos multinacionales (Perú y Ecuador). Especialista en SQL Server, Python, Power BI y Tableau sobre +50 millones de registros.",
      ctaPrimary: "Explorar proyectos",
      ctaSecondary: "Descargar CV (PDF)",
      socialLinkedin: "LinkedIn",
      socialGithub: "GitHub",
      socialEmail: "Email",
      portraitCaption: "Quinto Superior UNAC · Premio Innovación Alcon 2023 · ML PUCP (20/20)"
    },
    impact: {
      srTitle: "Impacto Cuantificable",
      m1: "Registros SAP, Salesforce & IQVIA modelados",
      m2: "Tiempo ETL T-SQL (25\u00A0→\u00A010\u00A0min) y Tableau LOD (5\u00A0→\u00A02\u00A0min)",
      m3: "Margen comercial protegido (Veritrade Perú & Ecuador)",
      m4: "Especialización ML PUCP · Quinto Superior UNAC"
    },
    projects: {
      eyebrow: "Casos de Estudio & Sistemas",
      title: "Portafolio de Proyectos",
      lead: "Arquitecturas analíticas, inteligencia comercial corporativa y productos de ciencia de datos auditados con métricas reales.",
      filterAll: "Todos (11)",
      filterBi: "BI & Commercial",
      filterDs: "Data Science & ML",
      filterEng: "Producto & Ingeniería",
      tierFeatured: "Casos Destacados",
      tierLab: "Laboratorio Técnico & Sistemas",
      viewCase: "Ver caso técnico →",
      ndaTag: "CASO CORPORATIVO · NDA",
      saasTag: "ARQUITECTURA SAAS",
      ndaNote: "Por acuerdos de confidencialidad corporativa no se publican capturas de pantalla internas. Se documenta la arquitectura, el flujo de datos y los resultados auditados.",
      saasNote: "Ficha técnica y flujo de arquitectura sin capturas con datos de clientes reales para resguardar privacidad operativa."
    },
    resume: {
      eyebrow: "Historial Profesional",
      title: "Trayectoria & Formación",
      lead: "Experiencia en multinacional farmacéutica, consultoría de datos y formación continua en ciencia de datos aplicada.",
      colExperience: "Experiencia Laboral",
      colEducation: "Formación, Certificaciones & Reconocimientos",
      exp1Role: "Consultor Principal de Business Intelligence & Data Science",
      exp1Date: "Ago 2025 - Presente",
      exp1Org: "Consultoría Independiente · Lima, Perú",
      exp1B1: "Diseño y despliegue de MedTargeting Perú (v9.1.0-mvp) integrando 1.19M de registros auditados (SUSALUD, RENIPRESS e IQVIA DDD), pronóstico LightGBM Walk-Forward (84.25% fiabilidad) y optimización territorial (-96.2% dispersión en Lima, -80.6% tiempo de planificación).",
      exp1B2: "Arquitectura del ecosistema LegalTech 3-en-1 para Poma Consultores Legales sobre 20 tablas PostgreSQL 17 con RLS/RBAC (+120 expedientes activos), reduciendo latencia SQL en -90% y auditoría de plazos SINOE en -66.7%.",
      exp1B3: "Desarrollo de plataformas analíticas, ERP gastronómico (+1,200 órdenes/mes, quiebres de 15% a < 2%) y SaaS financiero PropTech (liquidación mensual de 4 h a 15 min, -93.8%).",
      exp2Role: "Business Intelligence Analyst (Perú & Ecuador)",
      exp2Date: "Oct 2022 - Jul 2025",
      exp2Org: "Alcon Pharmaceutical · Vision Care & Surgical",
      exp2B1: "Optimización de pipelines ETL en SQL Server (T-SQL) sobre +50M de registros (SAP ERP, Salesforce CRM, IQVIA/Close-Up), reduciendo tiempos de ejecución de 25 a 10 minutos (-60%).",
      exp2B2: "Rediseño de modelos analíticos y cálculos Tableau LOD reduciendo latencia ejecutiva de 5 a 2 minutos (-60%) para dirección comercial de Perú y Ecuador.",
      exp2B3: "Automatización de reportes Sell-Out para 14 cadenas farmacéuticas (-81% esfuerzo manual) integrada con auditorías IQVIA (DDD/PM/PBS), Close-Up, Pitcher e inventarios SIT.",
      exp2B4: "Reactivación de Global Trade Intelligence (Veritrade, ingesta -97%, +8.5% margen protegido en 12 líneas) y liderazgo analítico en el lanzamiento de Systane Ultra Sin Preservantes (75% rotación Q1, 0% quiebres en +3,000 puntos de venta y S&OP).",
      exp3Role: "Analista de Datos (Prácticas Preprofesionales)",
      exp3Date: "Abr 2022 - Ago 2022",
      exp3Org: "Universidad Nacional del Callao (UNAC) · Callao, Perú",
      exp3B1: "Modelado relacional 3NF en SQL Server para +15,000 expedientes (5 cohortes, 2018-2022), depurando 95% de inconsistencias (error de 12.4% a 0.6%) y reduciendo la entrega de reportes Power BI de 5 días a 1 día (-80%).",
      edu1Role: "Titulado en Ingeniería de Sistemas",
      edu1Date: "2019 - 2023",
      edu1Org: "Universidad Nacional del Callao (UNAC)",
      edu1Badge: "Quinto Superior (Top 20%)",
      edu2Role: "Especialización en Machine Learning para la Industria",
      edu2Date: "Oct 2026",
      edu2Org: "PUCP / FABRICUM · Certificado Oficial",
      edu2Badge: "Completado · Nota 20.00 / 20.00",
      edu3Role: "Bootcamp de Ciencia de Datos con Python (34 h)",
      edu3Date: "Sep - Dic 2026",
      edu3Org: "Women in DataLab",
      edu4Role: "NASA International Space Apps Challenge (Sede Lima)",
      edu4Date: "Nov 2026",
      edu4Org: "Participación oficial · Equipo Pentanet (nasat.space)",
      edu5Role: "Premio Anual al Mérito \"Innovación\"",
      edu5Date: "2023",
      edu5Org: "Alcon Pharmaceutical (Perú & Ecuador)",
      edu6Role: "Idiomas",
      edu6Date: "ES / EN",
      edu6Note: "Español (Nativo) · Inglés (Intermedio B1)"
    },
    stack: {
      eyebrow: "Capacidades Técnicas",
      title: "Stack & Dominio Funcional",
      lead: "Tecnologías analíticas, bases de datos, modelado estadístico y ecosistema comercial aplicados en producción.",
      row1Title: "BI & Visualización",
      r1t1: "Power BI",
      r1t2: "DAX",
      r1t3: "Power Query (M)",
      r1t4: "Tableau (LOD)",
      r1t5: "Looker Studio",
      r1t6: "Plotly 3D",
      r1t7: "Deck.gl / MapLibre",
      r1t8: "Storytelling Ejecutivo",
      row2Title: "Datos, SQL & Geoespacial",
      r2t1: "SQL Server (T-SQL, Window Functions, CTEs)",
      r2t2: "PostgreSQL 17",
      r2t3: "Supabase (RLS/RBAC)",
      r2t4: "DuckDB",
      r2t5: "BigQuery",
      r2t6: "Modelado Kimball (Estrella)",
      r2t7: "Uber H3",
      r2t8: "GeoPandas / cKDTree",
      row3Title: "Python, Ingeniería & ML",
      r3t1: "Python 3.12",
      r3t2: "Pandas / NumPy / SciPy",
      r3t3: "LightGBM / XGBoost / Scikit-Learn",
      r3t4: "Walk-Forward Anti-Leakage",
      r3t5: "Playwright",
      r3t6: "FastAPI",
      r3t7: "Alteryx",
      r3t8: "Docker / Cloud Run / Pytest",
      row4Title: "Analítica Comercial & Web",
      r4t1: "SAP ERP",
      r4t2: "Salesforce CRM",
      r4t3: "Pitcher",
      r4t4: "IQVIA (DDD/PM/PBS) & Close-Up",
      r4t5: "Sell-In / Sell-Out",
      r4t6: "Market Share",
      r4t7: "S&OP / SIT",
      r4t8: "Next.js 14 / TypeScript / SEO-GEO"
    },
    contact: {
      eyebrow: "Contacto Directo",
      title: "Iniciemos la Conversación",
      lead: "Lima, Perú · Disponible para roles Senior en BI, Commercial Analytics y consultorías especializadas (Remoto / Híbrido).",
      emailTitle: "Email Directo",
      emailAction: "Enviar correo",
      copyAction: "Copiar",
      copiedAction: "Copiado",
      linkedinTitle: "LinkedIn",
      linkedinAction: "Ver perfil",
      githubTitle: "GitHub",
      githubAction: "Explorar repositorios",
      whatsappTitle: "WhatsApp",
      whatsappAction: "Iniciar chat"
    },
    modal: {
      problem: "Problema",
      architecture: "Arquitectura & Solución",
      impact: "Impacto Cuantificable",
      stack: "Stack Tecnológico",
      btnRepo: "Repositorio GitHub",
      btnDemo: "Ver demo",
      btnSite: "Sitio en vivo",
      versionMvp: "MVP v9.1 (Streamlit)",
      versionV1: "v1 (Power BI)"
    },
    footer: {
      copy: "© 2026 Juan Miguel Chocce Puma · Lima, Perú"
    }
  },
  en: {
    meta: {
      title: "Juan Miguel Chocce Puma | Business Intelligence & Commercial Analytics",
      description: "Portfolio of Juan Miguel Chocce Puma, Systems Engineer specializing in Business Intelligence, Commercial Analytics, and Data Science (SQL Server, Python, Power BI, Tableau) across 50M+ records in Peru and Ecuador.",
      cvHref: "assets/cv/Juan_Chocce_CV_EN.pdf"
    },
    a11y: {
      skipToContent: "Skip to main content",
      themeToDark: "Switch to dark mode",
      themeToLight: "Switch to light mode",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      closeModal: "Close technical case study",
      prevSlide: "Previous screenshot",
      nextSlide: "Next screenshot"
    },
    nav: {
      brand: "JUAN CHOCCE",
      brandSub: "BI · Analytics",
      projects: "Projects",
      experience: "Experience",
      stack: "Stack",
      contact: "Contact"
    },
    hero: {
      eyebrow: "LIMA, PERU · REMOTE / HYBRID",
      name: "Juan Miguel Chocce Puma",
      role: "Systems Engineer · Business Intelligence & Commercial Analytics",
      valueProp: "4+ years designing dimensional models, ETL pipelines, and commercial analytics in multinational environments (Peru & Ecuador). Specialist in SQL Server, Python, Power BI, and Tableau across 50M+ records.",
      ctaPrimary: "Explore projects",
      ctaSecondary: "Download CV (PDF)",
      socialLinkedin: "LinkedIn",
      socialGithub: "GitHub",
      socialEmail: "Email",
      portraitCaption: "UNAC Top 20% Honors · Alcon Innovation Award 2023 · PUCP ML (20/20)"
    },
    impact: {
      srTitle: "Quantifiable Impact",
      m1: "SAP, Salesforce & IQVIA records modeled",
      m2: "T-SQL ETL time (25\u00A0→\u00A010\u00A0min) & Tableau LOD (5\u00A0→\u00A02\u00A0min)",
      m3: "Commercial margin protected (Veritrade Peru & Ecuador)",
      m4: "PUCP Machine Learning Specialization · UNAC Top 20%"
    },
    projects: {
      eyebrow: "Case Studies & Systems",
      title: "Project Portfolio",
      lead: "Analytical architectures, corporate commercial intelligence, and data science products audited with verified metrics.",
      filterAll: "All (11)",
      filterBi: "BI & Commercial",
      filterDs: "Data Science & ML",
      filterEng: "Product & Engineering",
      tierFeatured: "Featured Case Studies",
      tierLab: "Technical Lab & Systems",
      viewCase: "View case study →",
      ndaTag: "CORPORATE CASE · NDA",
      saasTag: "SAAS ARCHITECTURE",
      ndaNote: "Due to corporate confidentiality agreements, internal screenshots are not published. Architecture, data flow, and audited results are documented below.",
      saasNote: "Technical specification and architecture flow presented without client-data screenshots to preserve operational privacy."
    },
    resume: {
      eyebrow: "Professional Record",
      title: "Experience & Education",
      lead: "Track record across multinational pharma, data consulting, and continuous applied data science education.",
      colExperience: "Work Experience",
      colEducation: "Education, Certifications & Awards",
      exp1Role: "Principal Business Intelligence & Data Science Consultant",
      exp1Date: "Aug 2025 - Present",
      exp1Org: "Independent Consulting · Lima, Peru",
      exp1B1: "Designed and deployed MedTargeting Peru (v9.1.0-mvp) integrating 1.19M audited records (SUSALUD, RENIPRESS, IQVIA DDD), Walk-Forward LightGBM forecasting (84.25% reliability), and territory optimization (-96.2% dispersion in Lima, -80.6% planning time).",
      exp1B2: "Architected the 3-in-1 LegalTech ecosystem for Poma Consultores Legales on 20 PostgreSQL 17 tables with RLS/RBAC (120+ active case files), cutting SQL latency by -90% and SINOE deadline audits by -66.7%.",
      exp1B3: "Built analytical platforms, a hospitality ERP (+1,200 orders/month, stockouts down from 15% to < 2%), and a PropTech financial SaaS (monthly settlement cut from 4 h to 15 min, -93.8%).",
      exp2Role: "Business Intelligence Analyst (Peru & Ecuador)",
      exp2Date: "Oct 2022 - Jul 2025",
      exp2Org: "Alcon Pharmaceutical · Vision Care & Surgical",
      exp2B1: "Optimized SQL Server (T-SQL) ETL pipelines across 50M+ records (SAP ERP, Salesforce CRM, IQVIA/Close-Up), cutting execution runtime from 25 to 10 minutes (-60%).",
      exp2B2: "Redesigned analytical models and Tableau LOD calculations, cutting executive query latency from 5 to 2 minutes (-60%) for Peru and Ecuador commercial leadership.",
      exp2B3: "Automated Sell-Out reporting across 14 pharmacy chains (-81% manual effort), integrated with IQVIA (DDD/PM/PBS), Close-Up, Pitcher, and SIT inventory monitoring.",
      exp2B4: "Rebuilt Global Trade Intelligence (Veritrade, -97% ingestion time, +8.5% gross margin protected across 12 lines) and led analytics for the Systane Ultra Preservative-Free launch (75% Q1 sell-through, 0% stockouts across 3,000+ POS and S&OP).",
      exp3Role: "Data Analyst Intern",
      exp3Date: "Apr 2022 - Aug 2022",
      exp3Org: "National University of Callao (UNAC) · Callao, Peru",
      exp3B1: "Built a 3NF relational schema in SQL Server for 15,000+ records (5 cohorts, 2018-2022), cleansing 95% of inconsistencies (error rate 12.4%\u00A0→\u00A00.6%) and cutting Power BI report delivery from 5 days to 1 day (-80%).",
      edu1Role: "B.S. in Systems Engineering (Licensed)",
      edu1Date: "2019 - 2023",
      edu1Org: "National University of Callao (UNAC)",
      edu1Badge: "Top 20% Academic Honors",
      edu2Role: "Machine Learning for Industry Specialization",
      edu2Date: "Oct 2026",
      edu2Org: "PUCP / FABRICUM · Official Certificate",
      edu2Badge: "Completed · Grade 20.00 / 20.00",
      edu3Role: "Data Science with Python Bootcamp (34 h)",
      edu3Date: "Sep - Dec 2026",
      edu3Org: "Women in DataLab",
      edu4Role: "NASA International Space Apps Challenge (Lima)",
      edu4Date: "Nov 2026",
      edu4Org: "Official participant · Team Pentanet (nasat.space)",
      edu5Role: "Annual Merit Award \"Innovation\"",
      edu5Date: "2023",
      edu5Org: "Alcon Pharmaceutical (Peru & Ecuador)",
      edu6Role: "Languages",
      edu6Date: "ES / EN",
      edu6Note: "Spanish (Native) · English (Intermediate B1)"
    },
    stack: {
      eyebrow: "Technical Capabilities",
      title: "Stack & Functional Domain",
      lead: "Analytical technologies, databases, statistical modeling, and commercial ecosystems deployed in production.",
      row1Title: "BI & Visualization",
      r1t1: "Power BI",
      r1t2: "DAX",
      r1t3: "Power Query (M)",
      r1t4: "Tableau (LOD)",
      r1t5: "Looker Studio",
      r1t6: "Plotly 3D",
      r1t7: "Deck.gl / MapLibre",
      r1t8: "Executive Storytelling",
      row2Title: "Data, SQL & Geospatial",
      r2t1: "SQL Server (T-SQL, Window Functions, CTEs)",
      r2t2: "PostgreSQL 17",
      r2t3: "Supabase (RLS/RBAC)",
      r2t4: "DuckDB",
      r2t5: "BigQuery",
      r2t6: "Kimball Star Schema",
      r2t7: "Uber H3",
      r2t8: "GeoPandas / cKDTree",
      row3Title: "Python, Engineering & ML",
      r3t1: "Python 3.12",
      r3t2: "Pandas / NumPy / SciPy",
      r3t3: "LightGBM / XGBoost / Scikit-Learn",
      r3t4: "Walk-Forward Anti-Leakage",
      r3t5: "Playwright",
      r3t6: "FastAPI",
      r3t7: "Alteryx",
      r3t8: "Docker / Cloud Run / Pytest",
      row4Title: "Commercial Analytics & Web",
      r4t1: "SAP ERP",
      r4t2: "Salesforce CRM",
      r4t3: "Pitcher",
      r4t4: "IQVIA (DDD/PM/PBS) & Close-Up",
      r4t5: "Sell-In / Sell-Out",
      r4t6: "Market Share",
      r4t7: "S&OP / SIT",
      r4t8: "Next.js 14 / TypeScript / SEO-GEO"
    },
    contact: {
      eyebrow: "Direct Contact",
      title: "Start a Conversation",
      lead: "Lima, Peru · Available for Senior BI, Commercial Analytics roles, and specialized consulting (Remote / Hybrid).",
      emailTitle: "Direct Email",
      emailAction: "Send email",
      copyAction: "Copy",
      copiedAction: "Copied",
      linkedinTitle: "LinkedIn",
      linkedinAction: "View profile",
      githubTitle: "GitHub",
      githubAction: "Explore repositories",
      whatsappTitle: "WhatsApp",
      whatsappAction: "Start chat"
    },
    modal: {
      problem: "Problem",
      architecture: "Architecture & Solution",
      impact: "Quantifiable Impact",
      stack: "Tech Stack",
      btnRepo: "GitHub Repository",
      btnDemo: "Live demo",
      btnSite: "Live site",
      versionMvp: "MVP v9.1 (Streamlit)",
      versionV1: "v1 (Power BI)"
    },
    footer: {
      copy: "© 2026 Juan Miguel Chocce Puma · Lima, Peru"
    }
  }
};

export function getLang() {
  const saved = localStorage.getItem('lang');
  return saved === 'en' ? 'en' : 'es';
}

export function t(path, lang = getLang()) {
  const dict = translations[lang] || translations.es;
  return path.split('.').reduce((acc, part) => (acc && part in acc ? acc[part] : null), dict);
}

export function initLang() {
  const initialLang = getLang();
  setLanguage(initialLang, false);

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-lang');
      if (selected === 'es' || selected === 'en') {
        setLanguage(selected, true);
      }
    });
  });
}

export function setLanguage(lang, persist = true) {
  const safeLang = lang === 'en' ? 'en' : 'es';
  if (persist) {
    localStorage.setItem('lang', safeLang);
  }
  document.documentElement.setAttribute('lang', safeLang);

  // Update language buttons
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const isActive = btn.getAttribute('data-lang') === safeLang;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  // Update document title & description
  const metaTitle = t('meta.title', safeLang);
  if (metaTitle) document.title = metaTitle;

  const metaDesc = document.querySelector('meta[name="description"]');
  const descValue = t('meta.description', safeLang);
  if (metaDesc && descValue) metaDesc.setAttribute('content', descValue);

  // Update CV download link for selected language
  const cvBtn = document.getElementById('cv-download-btn');
  const cvHref = t('meta.cvHref', safeLang);
  if (cvBtn && cvHref) cvBtn.setAttribute('href', cvHref);

  // Translate leaf nodes via textContent (never clobbers SVG icons)
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const value = t(key, safeLang);
    if (value !== null) {
      el.textContent = value;
    }
  });

  // Update dynamic aria-labels on icon buttons
  updateAriaLabels(safeLang);

  window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang: safeLang } }));
}

export function updateAriaLabels(lang = getLang()) {
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    themeBtn.setAttribute('aria-label', t(isDark ? 'a11y.themeToLight' : 'a11y.themeToDark', lang));
  }

  const menuBtn = document.getElementById('mobile-menu-btn');
  if (menuBtn) {
    const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-label', t(expanded ? 'a11y.closeMenu' : 'a11y.openMenu', lang));
  }

  const closeModalBtn = document.getElementById('modal-close-btn');
  if (closeModalBtn) closeModalBtn.setAttribute('aria-label', t('a11y.closeModal', lang));

  const prevBtn = document.getElementById('carousel-prev');
  if (prevBtn) prevBtn.setAttribute('aria-label', t('a11y.prevSlide', lang));

  const nextBtn = document.getElementById('carousel-next');
  if (nextBtn) nextBtn.setAttribute('aria-label', t('a11y.nextSlide', lang));
}
