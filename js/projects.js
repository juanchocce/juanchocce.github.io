/**
 * Projects Module: Portfolio rendering & Modal/Carousel Controller
 */

export const projectsData = [
  {
    id: "medtargeting",
    title: {
      es: "MedTargeting Perú – Commercial Intelligence & Route Optimization",
      en: "MedTargeting Peru – Commercial Intelligence & Route Optimization"
    },
    category: {
      es: "Commercial Analytics / Web Scraping",
      en: "Commercial Analytics / Web Scraping"
    },
    summary: {
      es: "Bot de scraping con Playwright y modelo analítico en SQL Server/Power BI para geolocalizar y priorizar médicos por potencial prescritor.",
      en: "Playwright scraping bot and SQL Server/Power BI analytical model to geolocate and target high-prescribing medical professionals."
    },
    stack: ["Python", "Playwright", "SQL Server", "Power BI", "SUSALUD Open Data"],
    problem: {
      es: "La fuerza de ventas farmacéutica carecía de visibilidad geolocalizada de médicos clave y sus turnos asistenciales, tardando días en planificar rutas sin criterios de prescripción.",
      en: "The pharmaceutical sales force lacked geolocated visibility of target physicians and hospital shifts, taking days to plan routes without prescription volume criteria."
    },
    solution: {
      es: "Desarrollo de un bot de Web Scraping de alto rendimiento con Playwright para extraer registros públicos de SUSALUD, cruzándolos en SQL Server con datos de distribución mayorista (DDD) y aplicando segmentación de Pareto para identificar médicos multisede.",
      en: "Developed a high-performance Web Scraping bot using Playwright to extract public records from SUSALUD, matching them in SQL Server with wholesale distribution data (DDD) and applying Pareto segmentation to target multi-clinic physicians."
    },
    impact: {
      es: "Reducción estimada del 30% en los tiempos de planificación territorial e incremento sustancial en la efectividad de cobertura médica.",
      en: "Estimated 30% reduction in territorial route planning time and a substantial increase in medical coverage effectiveness."
    },
    github: "https://github.com/juanchocce/MedTargeting-Peru-Optimizacion-Data-Driven-de-la-Fuerza-de-Ventas-Farmaceutica-POWER-BI",
    linkedin: "https://www.linkedin.com/in/juanchocce/details/projects/",
    images: ["assets/img/projects/med1.webp", "assets/img/projects/med2.webp", "assets/img/projects/med3.webp", 
      "assets/img/projects/med4.webp", "assets/img/projects/med5.webp", "assets/img/projects/med6.webp"]
  },
  {
    id: "launch-analytics",
    title: {
      es: "Launch Analytics – Systane Ultra Sin Preservantes",
      en: "Launch Analytics – Systane Ultra Preservative-Free"
    },
    category: {
      es: "Supply Chain & Commercial Strategy",
      en: "Supply Chain & Commercial Strategy"
    },
    summary: {
      es: "Modelado estadístico de demanda e inventarios SAP para lanzamiento regional sin rotura de stock en más de 3,000 farmacias.",
      en: "Statistical demand & SAP inventory modeling for a flawless regional product launch across 3,000+ pharmacy stores."
    },
    stack: ["Python", "Pandas", "SAP ERP", "Excel Avanzado"],
    problem: {
      es: "Necesidad de planificar la sustitución y lanzamiento de un producto oftalmológico clave en más de 3,000 locales de cadenas farmacéuticas en Perú y Ecuador sin generar desabastecimiento.",
      en: "Need to plan the replacement and launch of a flagship ophthalmic product across 3,000+ chain pharmacy locations in Peru & Ecuador without triggering stockouts."
    },
    solution: {
      es: "Procesamiento estadístico de 3 años de histórico de ventas y niveles de inventario en SAP mediante Python/Pandas para modelar la curva de adopción y demanda inicial.",
      en: "Statistical analysis of 3 years of sales history and SAP inventory levels using Python/Pandas to model initial adoption curves and demand forecasting."
    },
    impact: {
      es: "Distribución inicial exitosa de 5,000 unidades con rotación comercial del 75% en fase de lanzamiento y proyección optimizada para 10,000 unidades mensuales recurrentes sin roturas de stock.",
      en: "Successful initial distribution of 5,000 units with 75% commercial sell-through during launch phase, and optimized recurrent model for 10,000 monthly units with zero stockouts."
    },
    github: "https://github.com/juanchocce",
    linkedin: "https://www.linkedin.com/in/juanchocce/details/projects/",
    images: ["assets/img/launch-1.svg", "assets/img/launch-2.svg"]
  },
  {
    id: "global-trade",
    title: {
      es: "Global Trade Intelligence – Plataforma Aduanera & Pricing",
      en: "Global Trade Intelligence – Customs Analytics & Pricing"
    },
    category: {
      es: "Competitive Intelligence / BI",
      en: "Competitive Intelligence / BI"
    },
    summary: {
      es: "Arquitectura ETL e ingesta de Veritrade API para monitoreo continuo de importaciones y pricing de la competencia.",
      en: "ETL architecture and Veritrade API ingestion for continuous competitor import tracking and pricing intelligence."
    },
    stack: ["SQL Server", "Tableau", "Veritrade API", "Pipelines ETL"],
    problem: {
      es: "Ecosistema analítico de monitoreo aduanero desactualizado tras 3 años sin mantenimiento, impidiendo conocer los movimientos de importación/exportación de la competencia.",
      en: "Customs monitoring analytics ecosystem outdated after 3 years without maintenance, blocking visibility into competitor import/export dynamics."
    },
    solution: {
      es: "Reconstrucción total de la arquitectura de datos integrando registros masivos de Veritrade API mediante pipelines ETL en SQL Server y tableros interactivos en Tableau.",
      en: "Complete rebuild of data architecture integrating massive Veritrade API records via SQL Server ETL pipelines and Tableau interactive dashboards."
    },
    impact: {
      es: "Habilitó a la alta dirección la ejecución de análisis de Pricing Strategy y el seguimiento directo a competidores clave (Johnson & Johnson, Bausch + Lomb).",
      en: "Empowered C-level leadership to perform Pricing Strategy analysis and real-time tracking of top competitors (Johnson & Johnson, Bausch + Lomb)."
    },
    github: "https://github.com/juanchocce/Global-Trade-Intelligence-VERITRADE",
    linkedin: "https://www.linkedin.com/in/juanchocce/details/projects/",
    images: ["assets/img/veritrade-1.svg", "assets/img/veritrade-2.svg"]
  },
  {
    id: "erp-gastronomico",
    title: {
      es: "Sistema ERP Modular & BI para Sector Gastronómico",
      en: "Modular ERP & Business Analytics for Restaurant Sector"
    },
    category: {
      es: "Software Development & Business Analytics",
      en: "Software Development & Business Analytics"
    },
    summary: {
      es: "Aplicación desktop POS, inventario en tiempo real y panel de BI para cálculo inmediato de rentabilidad neta.",
      en: "Desktop POS software, real-time inventory tracking, and BI dashboard for instant net profit calculation."
    },
    stack: ["Python", "Flet (Flutter UI)", "Pandas", "ReportLab"],
    problem: {
      es: "Negocio gastronómico operaba con registro manual de comandas, sin trazabilidad de stock de insumos críticos ni visibilidad de rentabilidad en tiempo real.",
      en: "Gastronomic business operated with manual paper orders, lacking inventory stock traceability and real-time net profitability visibility."
    },
    solution: {
      es: "Desarrollo llave en mano de una aplicación desktop integral con arquitectura modular: POS rápido, control de inventario persistente y panel de BI que calcula utilidad neta restando costos operativos al instante.",
      en: "Turnkey desktop application development with modular architecture: high-speed POS, persistent inventory management, and BI panel calculating net profits instantly against operational costs."
    },
    impact: {
      es: "Reducción del 40% en el tiempo administrativo de consolidación y detección automatizada de horas punta de consumo para optimizar personal.",
      en: "40% reduction in administrative consolidation time and automated peak-hour consumption detection to optimize shift staffing."
    },
    github: "https://github.com/juanchocce/Sistema-ERP-Restaurante",
    linkedin: "https://www.linkedin.com/in/juanchocce/details/projects/",
    images: ["assets/img/projects/restaurante3.webp", "assets/img/projects/restaurante5.webp",
      "assets/img/projects/restaurante6.webp", "assets/img/projects/restaurante8.webp",
      "assets/img/projects/restaurante9.webp", "assets/img/projects/restaurante14.webp",
      "assets/img/projects/restaurante16.webp", "assets/img/projects/restaurante17.webp",
      "assets/img/projects/restaurante18.webp"]
  },
  {
    id: "tinka-analytics",
    title: {
      es: "Tinka-Analytics – Decoding Stochastic Patterns",
      en: "Tinka-Analytics – Decoding Stochastic Patterns"
    },
    category: {
      es: "Data Science & Stochastic Modeling",
      en: "Data Science & Stochastic Modeling"
    },
    summary: {
      es: "Modelado estocástico, Entropía de Shannon y 10,000 simulaciones de Monte Carlo sobre series temporales históricas.",
      en: "Stochastic modeling, Shannon Entropy analysis, and 10,000 Monte Carlo simulations on historical lottery draws."
    },
    stack: ["Python", "NumPy", "Pandas", "SciPy", "Matplotlib", "Seaborn"],
    problem: {
      es: "Analizar la aleatoriedad e identificar dependencias probabilísticas dentro de series temporales históricas de sorteos de lotería.",
      en: "Analyze randomness and identify potential probabilistic dependencies within historical lottery draw time series."
    },
    solution: {
      es: "Implementación de algoritmos de Entropía de Shannon para calcular el nivel de incertidumbre, matrices de co-ocurrencia para identificar clusters de repetición y 10,000 iteraciones de Simulación de Monte Carlo.",
      en: "Implementation of Shannon Entropy algorithms to calculate uncertainty levels, co-occurrence matrices for cluster identification, and 10,000 Monte Carlo simulation iterations."
    },
    impact: {
      es: "Modelado matemático completo para evaluación de escenarios probabilísticos y determinación de ciclos de latencia temporal en secuencias estocásticas.",
      en: "Full mathematical modeling framework for probabilistic scenario evaluation and temporal latency determination in stochastic sequences."
    },
    github: "https://github.com/juanchocce/Tinka-Analytics-Decoding-Patterns",
    linkedin: "https://www.linkedin.com/in/juanchocce/details/projects/",
    images: ["assets/img/projects/tinka1.webp", "assets/img/projects/tinka2.webp",
      "assets/img/projects/tinka3.webp", "assets/img/projects/tinka4.webp",
      "assets/img/projects/tinka5.webp", "assets/img/projects/tinka6.webp",
      "assets/img/projects/tinka7.webp", "assets/img/projects/tinka8.webp",
      "assets/img/projects/tinka9.webp", "assets/img/projects/tinka10.webp"]
  },
  {
    id: "unac-analytics",
    title: {
      es: "UNAC Data Analytics – Gestión Académica y Deserción",
      en: "UNAC Data Analytics – Academic Management & Retention"
    },
    category: {
      es: "Institutional BI & Data Modeling",
      en: "Institutional BI & Data Modeling"
    },
    summary: {
      es: "Modelo de datos relacional y dashboards Power BI para control y alerta temprana de deserción estudiantil post-pandemia.",
      en: "Relational data model and Power BI dashboards for early detection of post-pandemic student dropouts."
    },
    stack: ["SQL Server", "Power BI", "Python", "DAX"],
    problem: {
      es: "Dispersión masiva de registros académicos institucionales y falta de visibilidad del impacto post-pandemia en las tasas de deserción universitaria.",
      en: "Massive dispersion of institutional academic records and lack of post-pandemic visibility into university student dropout rates."
    },
    solution: {
      es: "Diseño de un modelo relacional en SQL Server, estandarización de datos desde orígenes heterogéneos y despliegue de tableros interactivos en Power BI con segmentación socioeconómica.",
      en: "Designed a relational data model in SQL Server, standardized data across heterogeneous sources, and deployed interactive Power BI dashboards with socioeconomic segmentation."
    },
    impact: {
      es: "Reducción del 40% en el tiempo de consolidación de indicadores y detección temprana de patrones de riesgo académico por semestre y carrera.",
      en: "40% reduction in indicator consolidation time and early detection of academic risk patterns by semester and major."
    },
    github: "https://github.com/juanchocce/UNAC-Data-Analytics",
    linkedin: "https://www.linkedin.com/in/juanchocce/details/projects/",
    images: ["assets/img/projects/proyectounac1.webp", "assets/img/projects/proyectounac2.webp",
      "assets/img/projects/proyectounac3.webp"
      ]
  },
  {
    id: "covid-peru",
    title: {
      es: "Análisis Epidemiológico y Demográfico COVID-19 Perú",
      en: "COVID-19 Epidemiological & Demographic Analysis - Peru"
    },
    category: {
      es: "Big Data Analytics / Public Health",
      en: "Big Data Analytics / Public Health"
    },
    summary: {
      es: "Pipeline ETL sobre datos abiertos del MINSA y modelo en estrella Power BI para mapas de calor y curvas de letalidad.",
      en: "ETL pipeline processing MINSA open data and Power BI star schema model for district heatmaps & mortality curves."
    },
    stack: ["SQL Server (T-SQL)", "Power BI", "Open Data MINSA"],
    problem: {
      es: "Necesidad de estructurar millones de registros abiertos brutos del MINSA con inconsistencias territoriales para visualizar el impacto epidemiológico nacional.",
      en: "Need to structure millions of raw MINSA open data records with geographic inconsistencies to visualize national epidemiological impact."
    },
    solution: {
      es: "Flujo ETL robusto para limpieza profunda, normalización geográfica estricta y diseño de un Modelo de Datos en Estrella conectado a reportes dinámicos en Power BI.",
      en: "Robust ETL workflow for deep cleaning, strict territorial normalization, and Star Schema Data Model connected to dynamic Power BI reports."
    },
    impact: {
      es: "Visualización precisa de curvas de letalidad, mapas de calor por distrito y pirámides poblacionales de vulnerabilidad para análisis de series temporales.",
      en: "Accurate visualization of case-fatality curves, district-level heatmaps, and vulnerability population pyramids for time series analysis."
    },
    github: "https://github.com/juanchocce/COVID-19-analysis-Peru",
    linkedin: "https://www.linkedin.com/in/juanchocce/details/projects/",
    images: ["assets/img/projects/covid1.webp"]
  }
];

let currentProjectIndex = 0;
let currentImageIndex = 0;

export function initProjects() {
  renderProjectsGrid();

  // Re-render project text on language change
  window.addEventListener('languageChanged', () => {
    renderProjectsGrid();
    // If modal is currently open, refresh modal text
    const modal = document.getElementById('modal-overlay');
    if (modal && modal.classList.contains('active')) {
      updateModalContent(projectsData[currentProjectIndex]);
    }
  });

  // Modal event listeners
  setupModalListeners();
}

function renderProjectsGrid() {
  const container = document.getElementById('projects-grid');
  if (!container) return;

  const lang = localStorage.getItem('lang') || 'es';
  const detailBtnText = lang === 'en' ? 'View Details & Screenshots' : 'Ver Detalle y Capturas';

  container.innerHTML = projectsData.map((project, idx) => {
    const title = project.title[lang] || project.title.es;
    const cat = project.category[lang] || project.category.es;
    const summary = project.summary[lang] || project.summary.es;
    const thumb = project.images[0] || 'assets/img/yo.png';

    const stackBadges = project.stack
      .map(tech => `<span class="stack-tag">${tech}</span>`)
      .join('');

    return `
      <div class="project-card" data-project-idx="${idx}">
        <div class="project-thumb-wrapper">
          <img src="${thumb}" alt="${title}" class="project-thumb" loading="lazy" onerror="this.src='assets/img/yo.png'">
          <span class="project-cat-badge">${cat}</span>
        </div>
        <div class="project-body">
          <h3 class="project-title">${title}</h3>
          <p class="project-summary">${summary}</p>
          <div class="project-stack">
            ${stackBadges}
          </div>
          <button class="btn btn-secondary btn-sm project-btn" data-action="open-modal" data-project-idx="${idx}">
            <svg class="icon" viewBox="0 0 24 24"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>
            ${detailBtnText}
          </button>
        </div>
      </div>
    `;
  }).join('');

  // Attach card click handlers
  container.querySelectorAll('[data-action="open-modal"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = parseInt(btn.getAttribute('data-project-idx'), 10);
      openModal(idx);
    });
  });

  container.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => {
      const idx = parseInt(card.getAttribute('data-project-idx'), 10);
      openModal(idx);
    });
  });
}

function setupModalListeners() {
  const modalOverlay = document.getElementById('modal-overlay');
  const closeBtn = document.getElementById('modal-close-btn');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        closeModal();
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      changeSlide(-1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      changeSlide(1);
    });
  }

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!modalOverlay || !modalOverlay.classList.contains('active')) return;

    if (e.key === 'Escape') {
      closeModal();
    } else if (e.key === 'ArrowLeft') {
      changeSlide(-1);
    } else if (e.key === 'ArrowRight') {
      changeSlide(1);
    }
  });
}

export function openModal(idx) {
  if (idx < 0 || idx >= projectsData.length) return;

  currentProjectIndex = idx;
  currentImageIndex = 0;

  const project = projectsData[idx];
  updateModalContent(project);

  const modalOverlay = document.getElementById('modal-overlay');
  if (modalOverlay) {
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

export function closeModal() {
  const modalOverlay = document.getElementById('modal-overlay');
  if (modalOverlay) {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}

export function changeSlide(direction) {
  const project = projectsData[currentProjectIndex];
  if (!project || !project.images || project.images.length === 0) return;

  const total = project.images.length;
  currentImageIndex = (currentImageIndex + direction + total) % total;
  updateCarouselImage();
}

function updateModalContent(project) {
  const lang = localStorage.getItem('lang') || 'es';

  // Modal Header
  const modalCat = document.getElementById('modal-cat');
  const modalTitle = document.getElementById('modal-title');

  if (modalCat) modalCat.textContent = project.category[lang] || project.category.es;
  if (modalTitle) modalTitle.textContent = project.title[lang] || project.title.es;

  // Modal Technical Sheet
  const modalProblem = document.getElementById('modal-problem');
  const modalSolution = document.getElementById('modal-solution');
  const modalImpact = document.getElementById('modal-impact');
  const modalStackContainer = document.getElementById('modal-stack-list');

  if (modalProblem) modalProblem.textContent = project.problem[lang] || project.problem.es;
  if (modalSolution) modalSolution.textContent = project.solution[lang] || project.solution.es;
  if (modalImpact) modalImpact.textContent = project.impact[lang] || project.impact.es;

  if (modalStackContainer) {
    modalStackContainer.innerHTML = project.stack
      .map(tech => `<span class="tag-badge">${tech}</span>`)
      .join('');
  }

  // Modal External Links
  const btnRepo = document.getElementById('modal-btn-repo');
  const btnDemo = document.getElementById('modal-btn-demo');

  if (btnRepo) {
    btnRepo.href = project.github;
    btnRepo.textContent = lang === 'en' ? 'View Repository' : 'Ver Repositorio';
  }

  if (btnDemo) {
    btnDemo.href = project.linkedin;
    btnDemo.textContent = lang === 'en' ? 'View on LinkedIn / Demo' : 'Ver en LinkedIn / Demo';
  }

  // Carousel Image & Counter
  updateCarouselImage();
}

function updateCarouselImage() {
  const project = projectsData[currentProjectIndex];
  if (!project) return;

  const slideImg = document.getElementById('carousel-img');
  const counter = document.getElementById('carousel-counter');

  const total = project.images.length;
  const currentSrc = project.images[currentImageIndex] || 'assets/img/yo.png';

  if (slideImg) {
    slideImg.style.opacity = '0.4';
    setTimeout(() => {
      slideImg.src = currentSrc;
      slideImg.style.opacity = '1';
    }, 150);
  }

  if (counter) {
    counter.textContent = `${currentImageIndex + 1} / ${total}`;
  }
}
