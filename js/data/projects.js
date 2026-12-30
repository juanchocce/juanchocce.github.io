/**
 * Fuente única de verdad de proyectos del portafolio (V4).
 * Esquema bilingüe ES / EN basado exclusivamente en hechos verificados (Base Maestra V3).
 */

export const PROJECTS = [
  {
    id: "medtargeting-mvp",
    tier: "featured",
    domain: "bi",
    isConfidential: false,
    period: {
      es: "2025 - 2026",
      en: "2025 - 2026"
    },
    title: {
      es: "MedTargeting Perú - Inteligencia Comercial y Ruteo Farmacéutico",
      en: "MedTargeting Peru - Pharmaceutical Commercial Intelligence & Routing"
    },
    subtitle: {
      es: "Plataforma end-to-end de targeting médico, pronóstico Walk-Forward y optimización territorial sobre 1.19M de registros auditados.",
      en: "End-to-end physician targeting, Walk-Forward forecasting, and territory optimization platform built on 1.19M audited records."
    },
    category: {
      es: "Commercial Analytics & ML",
      en: "Commercial Analytics & ML"
    },
    kpis: [
      {
        value: "1.19M",
        label: {
          es: "Registros auditados (SUSALUD + IQVIA)",
          en: "Audited records (SUSALUD + IQVIA)"
        }
      },
      {
        value: "84.25%",
        label: {
          es: "Fiabilidad pronóstico (WMAPE 15.75%)",
          en: "Forecast reliability (WMAPE 15.75%)"
        }
      },
      {
        value: "-96.2%",
        label: {
          es: "Dispersión geográfica Lima (96\u00A0→\u00A03.65\u00A0km)",
          en: "Lima geographic dispersion (96\u00A0→\u00A03.65\u00A0km)"
        }
      }
    ],
    problem: {
      es: "La fuerza de ventas farmacéutica planificaba rutas médicas con registros fragmentados y duplicados, dedicando 18 horas semanales por representante sin visibilidad de fuga de receta ni cobertura priorizada en médicos A/B.",
      en: "Pharmaceutical sales teams planned physician routes using fragmented, duplicated records, spending 18 hours per rep weekly with no visibility into prescription leakage or prioritized A/B physician coverage."
    },
    architecture: {
      es: "Ingesta automatizada con Playwright y SQL Server integrando 1,192,167 registros auditados (404,207 turnos SUSALUD / 1.76M horas médicas, 36,249 establecimientos RENIPRESS y 745,520 registros IQVIA DDD por S/ 257.56M en 49 meses). Deduplicación a 1,878 oftalmólogos (-92% duplicidades), triangulación espacial 3D con SciPy cKDTree sobre 588 Bricks, pronóstico LightGBM + Holt Walk-Forward (WMAPE 15.75% vs 21.43% Naive, R² = 0.9001) y app interactiva en Streamlit + Deck.gl / MapLibre con 28/28 tests validados.",
      en: "Automated Playwright and SQL Server ingestion integrating 1,192,167 audited records (404,207 SUSALUD shifts / 1.76M medical hours, 36,249 RENIPRESS facilities, and 745,520 IQVIA DDD records totaling S/ 257.56M over 49 months). Deduplicated to 1,878 ophthalmologists (-92% duplicates), 3D spatial triangulation via SciPy cKDTree across 588 Bricks, Walk-Forward LightGBM + Holt forecasting (WMAPE 15.75% vs 21.43% Naive, R² = 0.9001), and an interactive Streamlit + Deck.gl / MapLibre app backed by 28/28 passing tests."
    },
    impact: {
      es: "Reducción de dispersión geográfica en Lima de 96.00 a 3.65 km (-96.20%), detección de 27.42% de fuga de receta, ahorro de 271.13 h/mes (+404.6 visitas/mes), incremento de cobertura A/B de 62% a 90% (+28 pp) y recorte de planificación semanal de 18 a 3.5 h/representante (-80.6%).",
      en: "Reduced geographic dispersion in Lima from 96.00 to 3.65 km (-96.20%), identified 27.42% prescription leakage, saved 271.13 hours/month (+404.6 visits/month), lifted A/B coverage from 62% to 90% (+28 pp), and cut weekly route planning from 18 to 3.5 hours/rep (-80.6%)."
    },
    stack: [
      "Python 3.12",
      "SQL Server",
      "LightGBM",
      "SciPy cKDTree",
      "Streamlit",
      "Deck.gl / MapLibre",
      "Playwright",
      "Power BI"
    ],
    images: [
      "assets/img/projects/medtargeting-mvp/01.webp",
      "assets/img/projects/medtargeting-mvp/02.webp",
      "assets/img/projects/medtargeting-mvp/03.webp",
      "assets/img/projects/medtargeting-mvp/04.webp",
      "assets/img/projects/medtargeting-mvp/05.webp",
      "assets/img/projects/medtargeting-mvp/06.webp",
      "assets/img/projects/medtargeting-mvp/07.webp",
      "assets/img/projects/medtargeting-mvp/08.webp",
      "assets/img/projects/medtargeting-mvp/09.webp",
      "assets/img/projects/medtargeting-mvp/10.webp"
    ],
    legacyImages: [
      "assets/img/projects/medtargeting-v1/01.webp",
      "assets/img/projects/medtargeting-v1/02.webp",
      "assets/img/projects/medtargeting-v1/03.webp",
      "assets/img/projects/medtargeting-v1/04.webp",
      "assets/img/projects/medtargeting-v1/05.webp",
      "assets/img/projects/medtargeting-v1/06.webp"
    ],
    coverAspect: "16/10",
    links: {
      repo: "https://github.com/juanchocce/MEDTARGETING-MVP",
      demo: "https://medtargeting-mvp.streamlit.app",
      demoType: "app"
    }
  },
  {
    id: "global-trade-veritrade",
    tier: "featured",
    domain: "bi",
    isConfidential: true,
    period: {
      es: "Ene 2024 - Dic 2024",
      en: "Jan 2024 - Dec 2024"
    },
    title: {
      es: "Global Trade Intelligence - Plataforma Aduanera y Pricing (Alcon)",
      en: "Global Trade Intelligence - Customs & Pricing Platform (Alcon)"
    },
    subtitle: {
      es: "Reactivación de arquitectura ETL aduanera para inteligencia competitiva y defensa de margen en Perú y Ecuador.",
      en: "Rebuilt customs ETL architecture for competitive intelligence and margin defense across Peru and Ecuador."
    },
    category: {
      es: "Competitive Intelligence / BI",
      en: "Competitive Intelligence / BI"
    },
    kpis: [
      {
        value: "-97%",
        label: {
          es: "Tiempo de ingesta (3\u00A0días\u00A0→\u00A020\u00A0min)",
          en: "Ingestion time (3\u00A0days\u00A0→\u00A020\u00A0min)"
        }
      },
      {
        value: "+8.5%",
        label: {
          es: "Protección de margen bruto (12 líneas)",
          en: "Gross margin protection (12 lines)"
        }
      },
      {
        value: "95%",
        label: {
          es: "Retención de cuentas estratégicas",
          en: "Strategic account retention"
        }
      }
    ],
    problem: {
      es: "La plataforma de monitoreo aduanero llevaba 3 años inactiva, dejando a la dirección comercial sin visibilidad oportuna sobre volúmenes de importación ni estrategias de precios de laboratorios competidores.",
      en: "The customs monitoring platform had been inactive for 3 years, leaving commercial leadership without timely visibility into competitor import volumes or pricing moves."
    },
    architecture: {
      es: "Reconstrucción integral de pipelines ETL desde API Veritrade hacia SQL Server (T-SQL) y modelos ejecutivos en Tableau, automatizando la homologación arancelaria y el seguimiento continuo de más de 30 laboratorios competidores (10 directos clave).",
      en: "End-to-end rebuild of ETL pipelines from Veritrade API into SQL Server (T-SQL) and executive Tableau models, automating tariff normalization and continuous tracking of 30+ competitor labs (10 direct key competitors)."
    },
    impact: {
      es: "Reducción del tiempo de ingesta de 3 días a 20 minutos (-97%), habilitando soporte de pricing en Perú y Ecuador sobre 12 líneas estratégicas con +8.5% de protección en margen bruto y 95% de retención en cuentas clave.",
      en: "Cut data ingestion time from 3 days to 20 minutes (-97%), enabling Peru and Ecuador pricing strategy across 12 product lines with +8.5% gross margin protection and 95% retention of strategic accounts."
    },
    stack: [
      "SQL Server (T-SQL)",
      "Tableau",
      "Veritrade API",
      "Pipelines ETL",
      "Pricing Analytics"
    ],
    images: [],
    archFlow: ["Veritrade API", "SQL Server ETL", "Tableau Pricing"],
    archContext: {
      es: "Monitoreo aduanero y estrategia de precios · Perú & Ecuador",
      en: "Customs intelligence & pricing strategy · Peru & Ecuador"
    },
    coverAspect: "16/10",
    links: {
      repo: "https://github.com/juanchocce/Global-Trade-Intelligence-VERITRADE",
      demo: null
    }
  },
  {
    id: "launch-systane-ultra",
    tier: "featured",
    domain: "bi",
    isConfidential: true,
    period: {
      es: "Nov 2024 - Abr 2025",
      en: "Nov 2024 - Apr 2025"
    },
    title: {
      es: "Launch Analytics - Systane Ultra Sin Preservantes (Alcon)",
      en: "Launch Analytics - Systane Ultra Preservative-Free (Alcon)"
    },
    subtitle: {
      es: "Modelado de demanda e inventarios SAP para el lanzamiento regional en más de 3,000 puntos de venta sin quiebres de stock.",
      en: "SAP demand and inventory modeling for the regional launch across 3,000+ points of sale with zero stockouts."
    },
    category: {
      es: "Supply Chain & Demand Forecasting",
      en: "Supply Chain & Demand Forecasting"
    },
    kpis: [
      {
        value: "+3,000",
        label: {
          es: "Puntos de venta evaluados (PE y EC)",
          en: "Points of sale evaluated (PE & EC)"
        }
      },
      {
        value: "75%",
        label: {
          es: "Rotación en Q1 (5,000 uds. iniciales)",
          en: "Q1 sell-through (5,000 initial units)"
        }
      },
      {
        value: "0%",
        label: {
          es: "Quiebres de stock (10,000 uds./mes)",
          en: "Stockouts (10,000 units/month)"
        }
      }
    ],
    problem: {
      es: "El lanzamiento regional de Systane Ultra Sin Preservantes en Perú y Ecuador requería dimensionar con precisión la asignación inicial y reposición en más de 3,000 farmacias evitando sobrestock o desabastecimiento.",
      en: "The regional launch of Systane Ultra Preservative-Free across Peru and Ecuador required accurate initial allocation and replenishment sizing across 3,000+ pharmacies without overstocking or stockouts."
    },
    architecture: {
      es: "Como lead de analítica de datos, desarrollé el modelado de demanda en Python y Pandas sobre 3 años de series históricas extraídas de SAP ERP, integrando curvas de rotación por cadena y estacionalidad regional.",
      en: "As data analytics lead, I built Python and Pandas demand models over 3 years of SAP ERP historical time series, incorporating chain-level sell-through curves and regional seasonality."
    },
    impact: {
      es: "Asignación inicial calibrada de 5,000 unidades logrando 75% de rotación durante el primer trimestre y estabilizando el abastecimiento continuo en 10,000 unidades mensuales con 0% quiebres de stock.",
      en: "Calibrated an initial allocation of 5,000 units achieving 75% first-quarter sell-through and sustaining continuous replenishment at 10,000 units/month with 0% stockouts."
    },
    stack: [
      "Python",
      "Pandas",
      "Time Series",
      "SAP ERP",
      "Demand Forecasting"
    ],
    images: [],
    archFlow: ["SAP ERP (3 años)", "Python Time Series", "3,000+ Farmacias"],
    archContext: {
      es: "Demanda, asignación inicial y abastecimiento regional · Alcon",
      en: "Demand modeling, initial allocation & regional supply · Alcon"
    },
    coverAspect: "16/10",
    links: {
      repo: null,
      demo: null
    }
  },
  {
    id: "poma-legaltech",
    tier: "featured",
    domain: "engineering",
    isConfidential: false,
    period: {
      es: "Oct 2025 - Presente",
      en: "Oct 2025 - Present"
    },
    title: {
      es: "Poma Consultores Legales - Ecosistema LegalTech 3-en-1",
      en: "Poma Consultores Legales - 3-in-1 LegalTech Ecosystem"
    },
    subtitle: {
      es: "Plataforma web YMYL/GEO, Portal Extranet y ERP interno sobre PostgreSQL 17 con RLS y motor procesal SINOE.",
      en: "YMYL/GEO web platform, Client Extranet, and internal ERP on PostgreSQL 17 with RLS and SINOE deadline engine."
    },
    category: {
      es: "Full-Stack Data & LegalTech",
      en: "Full-Stack Data & LegalTech"
    },
    kpis: [
      {
        value: "-90%",
        label: {
          es: "Latencia SQL (5\u00A0s\u00A0→\u00A0500\u00A0ms)",
          en: "SQL latency (5\u00A0s\u00A0→\u00A0500\u00A0ms)"
        }
      },
      {
        value: "-66.7%",
        label: {
          es: "Auditoría plazos SINOE (3\u00A0→\u00A01\u00A0día)",
          en: "SINOE deadline audit (3\u00A0→\u00A01\u00A0day)"
        }
      },
      {
        value: "+120",
        label: {
          es: "Expedientes activos (20 tablas RLS)",
          en: "Active case files (20 RLS tables)"
        }
      }
    ],
    problem: {
      es: "El estudio jurídico operaba con control manual de plazos procesales, búsqueda lenta de documentación dispersa y sin portal seguro para clientes ni presencia técnica optimizada para búsquedas legales.",
      en: "The law firm relied on manual procedural deadline tracking, slow searches across scattered documents, and lacked a secure client portal or technically optimized legal search presence."
    },
    architecture: {
      es: "Ecosistema 3-en-1 en Next.js 14 y TypeScript sobre 20 tablas en PostgreSQL 17 (Supabase) con RBAC de 4 roles y Row-Level Security (RLS) para +120 expedientes activos. Estrategia documental Zero-Blob sobre 5 TB en Drive, motor procesal SINOE bajo Ley N.° 30229, 0 errores TypeScript, 99.9% uptime y Lighthouse > 90.",
      en: "3-in-1 Next.js 14 and TypeScript ecosystem backed by 20 PostgreSQL 17 tables (Supabase) with 4-role RBAC and Row-Level Security (RLS) managing 120+ active case files. Zero-Blob document strategy over 5 TB Drive storage, SINOE procedural engine under Law No. 30229, 0 TypeScript errors, 99.9% uptime, and Lighthouse > 90."
    },
    impact: {
      es: "Latencia SQL reducida de 5 s a 500 ms (-90%), búsqueda documental de 15 a 6 minutos (-60%) y auditoría de plazos SINOE de 3 a 1 día (-66.7%) con operación continua en producción.",
      en: "Cut SQL latency from 5 s to 500 ms (-90%), document search time from 15 to 6 minutes (-60%), and SINOE deadline audits from 3 to 1 day (-66.7%) in continuous production."
    },
    stack: [
      "Next.js 14",
      "TypeScript",
      "PostgreSQL 17",
      "Supabase RLS",
      "Tailwind CSS",
      "SEO / GEO"
    ],
    images: [
      "assets/img/projects/poma-abogados/01.webp",
      "assets/img/projects/poma-abogados/02.webp",
      "assets/img/projects/poma-abogados/03.webp",
      "assets/img/projects/poma-abogados/04.webp",
      "assets/img/projects/poma-abogados/05.webp",
      "assets/img/projects/poma-abogados/06.webp"
    ],
    coverAspect: "16/10",
    links: {
      repo: "https://github.com/juanchocce/poma-asociados",
      demo: "https://www.pomaabogados.pe",
      demoType: "site"
    }
  },
  {
    id: "nasat-space-apps",
    tier: "lab",
    domain: "ds",
    isConfidential: false,
    period: {
      es: "Nov 2026",
      en: "Nov 2026"
    },
    title: {
      es: "NASAt .SPACE - Armonización Satelital MODIS/VIIRS (NASA Space Apps)",
      en: "NASAt .SPACE - MODIS/VIIRS Satellite Harmonization (NASA Space Apps)"
    },
    subtitle: {
      es: "Armonización de 2.44M de detecciones NASA FIRMS (2000-2026) con Uber H3, DuckDB y alerta temprana Poisson-Gamma.",
      en: "Harmonization of 2.44M NASA FIRMS detections (2000-2026) using Uber H3, DuckDB, and Poisson-Gamma early warning."
    },
    category: {
      es: "Geospatial Data Science / Cloud",
      en: "Geospatial Data Science / Cloud"
    },
    kpis: [
      {
        value: "2.44M",
        label: {
          es: "Detecciones FIRMS (2000-2026)",
          en: "FIRMS detections (2000-2026)"
        }
      },
      {
        value: "r = 0.9879",
        label: {
          es: "MAPE mensual 92.89%\u00A0→\u00A015.12%",
          en: "Monthly MAPE 92.89%\u00A0→\u00A015.12%"
        }
      },
      {
        value: "+47.7%",
        label: {
          es: "Brier Skill Score Alerta 2027",
          en: "2027 Early Warning Brier Skill Score"
        }
      }
    ],
    problem: {
      es: "Los sensores satelitales MODIS (1 km) y VIIRS (375 m) presentan discrepancias de escala superiores al 90% y contaminación por anomalías geomagnéticas (SAMA) y fuentes fijas, impidiendo series históricas comparables de incendios en Perú.",
      en: "MODIS (1 km) and VIIRS (375 m) satellite sensors exhibit >90% scale discrepancies alongside South Atlantic Anomaly (SAMA) and stationary thermal noise, preventing comparable historical fire series in Peru."
    },
    architecture: {
      es: "Desarrollado para NASA International Space Apps Challenge 2026 (Equipo Pentanet, Lima). Procesamiento de 2,439,271 detecciones NASA FIRMS (2000-2026) filtrando 150,000 falsos positivos SAMA y 1,131 celdas volcánicas/industriales hacia 2,168,246 focos limpios y 1,090,622 celdas-día Uber H3 Res 6 cruzadas con INEI WFS. API en DuckDB + FastAPI (15 endpoints) desplegada en Google Cloud Run con 27/27 tests.",
      en: "Built for NASA International Space Apps Challenge 2026 (Team Pentanet, Lima). Processed 2,439,271 NASA FIRMS detections (2000-2026), filtering 150,000 SAMA false positives and 1,131 volcanic/industrial cells into 2,168,246 clean hotspots and 1,090,622 Uber H3 Res 6 cell-days joined with INEI WFS. Served via DuckDB + FastAPI (15 endpoints) on Google Cloud Run with 27/27 tests."
    },
    impact: {
      es: "Reducción del MAPE mensual inter-sensor de 92.89% a 15.12% (r = 0.9879) y MAPE anual de 91.34% a 5.59%, junto a un modelo de Alerta Temprana 2027 Poisson-Gamma con +47.7% en Brier Skill Score.",
      en: "Reduced inter-sensor monthly MAPE from 92.89% to 15.12% (r = 0.9879) and annual MAPE from 91.34% to 5.59%, alongside a 2027 Poisson-Gamma Early Warning model achieving +47.7% Brier Skill Score."
    },
    stack: [
      "Python 3.12",
      "DuckDB",
      "Uber H3",
      "FastAPI",
      "GeoPandas",
      "Google Cloud Run",
      "Docker"
    ],
    images: [
      "assets/img/projects/nasat-space-apps/01.webp",
      "assets/img/projects/nasat-space-apps/02.webp",
      "assets/img/projects/nasat-space-apps/03.webp",
      "assets/img/projects/nasat-space-apps/04.webp",
      "assets/img/projects/nasat-space-apps/05.webp",
      "assets/img/projects/nasat-space-apps/06.webp"
    ],
    coverAspect: "16/10",
    links: {
      repo: "https://github.com/binnicordova/ai-NASA-hackathon",
      demo: "https://nasat.space",
      demoType: "site"
    }
  },
  {
    id: "tinka-analytics",
    tier: "lab",
    domain: "ds",
    isConfidential: false,
    period: {
      es: "Nov 2025 - Dic 2026",
      en: "Nov 2025 - Dec 2026"
    },
    title: {
      es: "Tinka Analytics - Auditoría Estocástica y Laboratorio Anti-Leakage",
      en: "Tinka Analytics - Stochastic Audit & Anti-Leakage ML Lab"
    },
    subtitle: {
      es: "32 años de sorteos auditados (1,355 únicos) con pruebas estadísticas, Walk-Forward ML/DL y Monte Carlo vectorizado.",
      en: "32 years of audited draws (1,355 unique) with statistical testing, Walk-Forward ML/DL, and vectorized Monte Carlo."
    },
    category: {
      es: "Data Science & Stochastic Modeling",
      en: "Data Science & Stochastic Modeling"
    },
    kpis: [
      {
        value: "99.71%",
        label: {
          es: "Entropía de Shannon (p = 0.9825)",
          en: "Shannon Entropy (p = 0.9825)"
        }
      },
      {
        value: "-99.3%",
        label: {
          es: "Monte Carlo 100k (4.5\u00A0min\u00A0→\u00A01.8\u00A0s)",
          en: "100k Monte Carlo (4.5\u00A0min\u00A0→\u00A01.8\u00A0s)"
        }
      },
      {
        value: "39/39",
        label: {
          es: "Tests unitarios e integración (0.19 MB)",
          en: "Unit & integration tests (0.19 MB)"
        }
      }
    ],
    problem: {
      es: "Evaluar con rigor científico si existen patrones explotables o sesgos en 32 años de sorteos históricos hasta el formato vigente 6/53, evitando fugas de datos y sobreajuste común en modelos ingenuos.",
      en: "Rigorously test whether exploitable patterns or biases exist across 32 years of historical draws up to the 6/53 format, preventing data leakage and overfitting common in naive models."
    },
    architecture: {
      es: "Pipeline ETL determinista (2,637 filas\u00A0→\u00A01,355 sorteos únicos, -48.6% duplicados), auditoría Chi-Cuadrado (p = 0.9825), Entropía de Shannon (99.71%) y prueba de Falacia del Jugador (r = +0.00064). Laboratorio Walk-Forward anti-leakage (.shift(1)) comparando XGBoost, Random Forest, LogReg, MLPClassifier (35 épocas) y Bayes Beta-Binomial, expuesto en FastAPI + Streamlit.",
      en: "Deterministic ETL pipeline (2,637 rows\u00A0→\u00A01,355 unique draws, -48.6% duplicates), Chi-Square audit (p = 0.9825), Shannon Entropy (99.71%), and Gambler's Fallacy test (r = +0.00064). Anti-leakage (.shift(1)) Walk-Forward lab comparing XGBoost, Random Forest, LogReg, MLPClassifier (35 epochs), and Beta-Binomial Bayes, served via FastAPI + Streamlit."
    },
    impact: {
      es: "Demostración empírica de aleatoriedad justa sin sesgos predictivos, aceleración de 100,000 simulaciones Monte Carlo vectorizadas de 4.5 min a 1.8 s (-99.3%) y suite reproducible con 39/39 tests en solo 0.19 MB.",
      en: "Empirical proof of fair randomness without predictive bias, vectorized 100,000-draw Monte Carlo accelerated from 4.5 min to 1.8 s (-99.3%), and a reproducible 39/39 test suite in just 0.19 MB."
    },
    stack: [
      "Python 3.12",
      "XGBoost",
      "Scikit-Learn",
      "SciPy",
      "FastAPI",
      "Streamlit",
      "Pytest"
    ],
    images: [
      "assets/img/projects/tinka-analytics/08.webp",
      "assets/img/projects/tinka-analytics/10.webp",
      "assets/img/projects/tinka-analytics/03.webp",
      "assets/img/projects/tinka-analytics/05.webp",
      "assets/img/projects/tinka-analytics/11.webp",
      "assets/img/projects/tinka-analytics/01.webp",
      "assets/img/projects/tinka-analytics/02.webp",
      "assets/img/projects/tinka-analytics/04.webp",
      "assets/img/projects/tinka-analytics/06.webp",
      "assets/img/projects/tinka-analytics/07.webp",
      "assets/img/projects/tinka-analytics/09.webp",
      "assets/img/projects/tinka-analytics/12.webp"
    ],
    coverAspect: "16/10",
    links: {
      repo: "https://github.com/juanchocce/Tinka-Analytics-Decoding-Patterns",
      demo: "https://tinka-analytics.streamlit.app",
      demoType: "app"
    }
  },
  {
    id: "peru-sismos-simulator",
    tier: "lab",
    domain: "ds",
    isConfidential: false,
    period: {
      es: "Nov 2026",
      en: "Nov 2026"
    },
    title: {
      es: "Observatorio Sísmico del Perú - Modelado PGA y Simulador 3D",
      en: "Peru Seismic Observatory - PGA Modeling & 3D Simulator"
    },
    subtitle: {
      es: "Unificación de +470 años de registros sísmicos (1552-2026) con amplificación local en Lima y propagación cinemática 3D.",
      en: "Unifying 470+ years of Peruvian seismic records (1552-2026) with Lima soil amplification and 3D kinematic wave propagation."
    },
    category: {
      es: "Geospatial Simulation & Data Science",
      en: "Geospatial Simulation & Data Science"
    },
    kpis: [
      {
        value: "+470 años",
        label: {
          es: "Histórico unificado (1552-2026)",
          en: "Unified catalog (1552-2026)"
        }
      },
      {
        value: "12,734",
        label: {
          es: "Vértices PB2002 en esfera 3D",
          en: "PB2002 vertices on 3D unit sphere"
        }
      },
      {
        value: "1.00x - 2.17x",
        label: {
          es: "Amplificación local PGA en Lima",
          en: "Local PGA amplification in Lima"
        }
      }
    ],
    problem: {
      es: "Los catálogos sísmicos históricos (IGP, ACELDAT, USGS) están fragmentados y rara vez traducen la física de subducción y amplificación de suelos en herramientas interactivas comprensibles para análisis distrital.",
      en: "Historical seismic catalogs (IGP, ACELDAT, USGS) are fragmented and rarely translate subduction physics and local soil amplification into interactive tools for district-level risk exploration."
    },
    architecture: {
      es: "Unificación en PyArrow de +470 años de sismos (1552-2026) desde IGP, ACELDAT, USGS y el modelo tectónico PB2002 densificado a 12,734 vértices sobre esfera unitaria 3D indexada con SciPy cKDTree. Modelado anti-leakage de PGA %g con amplificación no lineal local en Lima (1.00x a 2.17x) y simulador cinemático 3D en Plotly (go.Mesh3d, Onda P 6.5 km/s vs Onda S 3.8 km/s).",
      en: "PyArrow unification of 470+ years of earthquakes (1552-2026) across IGP, ACELDAT, USGS, and the PB2002 tectonic boundary model densified to 12,734 vertices on a 3D unit sphere indexed via SciPy cKDTree. Anti-leakage PGA %g modeling with nonlinear local Lima amplification (1.00x to 2.17x) and a Plotly 3D kinematic simulator (go.Mesh3d, P-wave 6.5 km/s vs S-wave 3.8 km/s)."
    },
    impact: {
      es: "Plataforma científica y ciudadana validada de extremo a extremo con 9/9 vistas interactivas y 11/11 tablas verificadas automáticamente mediante Streamlit AppTest.",
      en: "End-to-end validated scientific and civic platform with 9/9 interactive views and 11/11 tables automatically verified via Streamlit AppTest."
    },
    stack: [
      "Python 3.12",
      "SciPy cKDTree",
      "Plotly 3D",
      "PyArrow",
      "Streamlit",
      "AppTest"
    ],
    images: [
      "assets/img/projects/peru-sismos/06.webp",
      "assets/img/projects/peru-sismos/04.webp",
      "assets/img/projects/peru-sismos/05.webp",
      "assets/img/projects/peru-sismos/07.webp",
      "assets/img/projects/peru-sismos/08.webp",
      "assets/img/projects/peru-sismos/09.webp",
      "assets/img/projects/peru-sismos/10.webp",
      "assets/img/projects/peru-sismos/11.webp",
      "assets/img/projects/peru-sismos/01.webp",
      "assets/img/projects/peru-sismos/02.webp",
      "assets/img/projects/peru-sismos/03.webp"
    ],
    coverAspect: "16/10",
    links: {
      repo: "https://github.com/juanchocce/peru-sismos-simulator",
      demo: null
    }
  },
  {
    id: "unac-analytics",
    tier: "lab",
    domain: "bi",
    isConfidential: false,
    period: {
      es: "Abr 2022 - Ago 2022",
      en: "Apr 2022 - Aug 2022"
    },
    title: {
      es: "UNAC Data Analytics - Gestión Académica y Calidad de Datos",
      en: "UNAC Data Analytics - Academic Management & Data Quality"
    },
    subtitle: {
      es: "Modelo relacional 3NF en SQL Server y tableros Power BI sobre +15,000 expedientes (5 cohortes 2018-2022).",
      en: "3NF relational schema in SQL Server and Power BI dashboards covering 15,000+ student records (5 cohorts 2018-2022)."
    },
    category: {
      es: "Institutional BI & Data Modeling",
      en: "Institutional BI & Data Modeling"
    },
    kpis: [
      {
        value: "-80%",
        label: {
          es: "Entrega de reportes (5\u00A0días\u00A0→\u00A01\u00A0día)",
          en: "Report delivery (5\u00A0days\u00A0→\u00A01\u00A0day)"
        }
      },
      {
        value: "12.4%\u00A0→\u00A00.6%",
        label: {
          es: "Tasa de error tras depuración (95%)",
          en: "Error rate after cleansing (95%)"
        }
      },
      {
        value: "+15,000",
        label: {
          es: "Expedientes (100% población)",
          en: "Records (100% student population)"
        }
      }
    ],
    problem: {
      es: "Los registros académicos institucionales de 5 cohortes (2018-2022) presentaban 12.4% de inconsistencias y requerían 5 días hábiles de consolidación manual para generar reportes de gestión.",
      en: "Institutional academic records across 5 cohorts (2018-2022) suffered from a 12.4% inconsistency rate and required 5 business days of manual consolidation per management report."
    },
    architecture: {
      es: "Diseño de esquema relacional en Tercera Forma Normal (3NF) en SQL Server para más de 15,000 expedientes, reglas de calidad de datos y paneles tabulares en Power BI (DAX) cubriendo el 100% de la población estudiantil.",
      en: "Third Normal Form (3NF) relational schema in SQL Server for 15,000+ student records, automated data quality cleansing rules, and tabular Power BI (DAX) dashboards covering 100% of the student population."
    },
    impact: {
      es: "Depuración del 95% de inconsistencias (tasa de error de 12.4% a 0.6%) y reducción del ciclo de entrega de reportes institucionales de 5 días hábiles a 1 día (-80%).",
      en: "Eliminated 95% of data inconsistencies (error rate down from 12.4% to 0.6%) and cut institutional report turnaround from 5 business days to 1 day (-80%)."
    },
    stack: [
      "SQL Server",
      "Power BI",
      "DAX",
      "Modelado 3NF",
      "Data Quality"
    ],
    images: [
      "assets/img/projects/unac-analytics/01.webp",
      "assets/img/projects/unac-analytics/02.webp",
      "assets/img/projects/unac-analytics/03.webp"
    ],
    coverAspect: "16/10",
    links: {
      repo: "https://github.com/juanchocce/UNAC-Data-Analytics",
      demo: null
    }
  },
  {
    id: "covid-minsa-peru",
    tier: "lab",
    domain: "bi",
    isConfidential: false,
    period: {
      es: "Ago 2022 - Dic 2022",
      en: "Aug 2022 - Dec 2022"
    },
    title: {
      es: "COVID-19 Perú - Modelado Dimensional Kimball sobre Datos MINSA",
      en: "COVID-19 Peru - Kimball Star Schema on MINSA Open Data"
    },
    subtitle: {
      es: "Esquema estrella de alto rendimiento sobre +4.5M de registros abiertos del MINSA con homologación geográfica nacional.",
      en: "High-performance star schema over 4.5M+ MINSA open records with nationwide geographic standardization."
    },
    category: {
      es: "Data Warehousing & Public Health BI",
      en: "Data Warehousing & Public Health BI"
    },
    kpis: [
      {
        value: "+4.5M",
        label: {
          es: "Registros abiertos MINSA",
          en: "MINSA open data records"
        }
      },
      {
        value: "-96%",
        label: {
          es: "Latencia agregación (18\u00A0s\u00A0→\u00A0650\u00A0ms)",
          en: "Aggregation latency (18\u00A0s\u00A0→\u00A0650\u00A0ms)"
        }
      },
      {
        value: "-65%",
        label: {
          es: "Peso del modelo en memoria",
          en: "In-memory model footprint"
        }
      }
    ],
    problem: {
      es: "Los archivos abiertos del MINSA superaban los 4.5 millones de registros con inconsistencias geográficas y tiempos de consulta de 18 segundos en agregaciones temporales.",
      en: "Raw MINSA open datasets exceeded 4.5 million rows with geographic inconsistencies and 18-second query times on temporal aggregations."
    },
    architecture: {
      es: "Ingesta, depuración y homologación geográfica nacional en SQL Server (T-SQL), transformando tablas planas en un modelo dimensional Kimball (esquema estrella) optimizado para el motor VertiPaq de Power BI.",
      en: "Ingestion, cleansing, and nationwide geographic standardization in SQL Server (T-SQL), transforming flat tables into a Kimball star schema tuned for Power BI's VertiPaq engine."
    },
    impact: {
      es: "Latencia de agregación temporal reducida de 18 s a 650 ms (-96%) y reducción del 65% en el peso del modelo en memoria para exploración epidemiológica fluida.",
      en: "Cut temporal aggregation latency from 18 s to 650 ms (-96%) and reduced in-memory model size by 65% for responsive epidemiological analysis."
    },
    stack: [
      "SQL Server (T-SQL)",
      "Power BI",
      "Kimball Star Schema",
      "Open Data MINSA"
    ],
    images: [
      "assets/img/projects/covid-peru/01.webp"
    ],
    coverAspect: "16/10",
    links: {
      repo: "https://github.com/juanchocce/COVID-19-analysis-Peru",
      demo: null
    }
  },
  {
    id: "gastronomia-erp-bi",
    tier: "lab",
    domain: "engineering",
    isConfidential: false,
    period: {
      es: "Ene 2026 - Mar 2026",
      en: "Jan 2026 - Mar 2026"
    },
    title: {
      es: "Plataforma Comercial, ERP & BI para Sector Gastronómico",
      en: "Hospitality Commercial Platform, ERP & BI"
    },
    subtitle: {
      es: "Solución reutilizable de catálogo digital, pedidos, control de inventario por recetas/mermas y cierre diario de utilidad neta.",
      en: "Reusable digital catalog, ordering, recipe/waste inventory control, and daily net-profit closing platform for restaurants."
    },
    category: {
      es: "Producto Digital & BI Operativo",
      en: "Digital Product & Operational BI"
    },
    kpis: [
      {
        value: "+1,200",
        label: {
          es: "Órdenes mensuales procesadas",
          en: "Monthly orders processed"
        }
      },
      {
        value: "15%\u00A0→\u00A0<\u00A02%",
        label: {
          es: "Quiebres en +150 SKUs controlados",
          en: "Stockouts across 150+ tracked SKUs"
        }
      },
      {
        value: "-77.8%",
        label: {
          es: "Cierre de caja y margen (45\u00A0→\u00A010\u00A0min)",
          en: "Daily cash & margin close (45\u00A0→\u00A010\u00A0min)"
        }
      }
    ],
    problem: {
      es: "Operaciones gastronómicas trabajaban con pedidos manuales, 15% de quiebres en insumos críticos por falta de trazabilidad de recetas y mermas, y cierres diarios de caja de 45 minutos sin visibilidad inmediata de utilidad neta.",
      en: "Restaurant operations relied on manual ordering, 15% stockouts across critical ingredients due to untracked recipes and waste, and 45-minute daily cash closes without immediate net-profit visibility."
    },
    architecture: {
      es: "Producto modular reutilizable para múltiples restaurantes combinando catálogo web de pedidos, aplicación operativa ERP en Python/Flet, analítica de recetas e inventario con Pandas para +150 SKUs y reportes ejecutivos automatizados en ReportLab.",
      en: "Modular multi-restaurant product combining a web catalog & ordering front end, Python/Flet ERP operations suite, Pandas recipe and inventory analytics covering 150+ SKUs, and automated ReportLab executive reports."
    },
    impact: {
      es: "Procesamiento continuo de +1,200 órdenes/mes, reducción de quiebres de inventario de 15% a < 2% en +150 SKUs y recorte del cierre diario de caja y utilidad neta de 45 a 10 minutos (-77.8%).",
      en: "Sustained processing of 1,200+ monthly orders, cut inventory stockouts from 15% to < 2% across 150+ SKUs, and reduced daily cash and net-profit closing time from 45 to 10 minutes (-77.8%)."
    },
    stack: [
      "Python",
      "Pandas",
      "Flet",
      "ReportLab",
      "Web Catalog & Orders",
      "BI Operativo"
    ],
    images: [
      "assets/img/projects/yafrank-web/02.webp",
      "assets/img/projects/yafrank-web/03.webp",
      "assets/img/projects/yafrank-web/04.webp",
      "assets/img/projects/yafrank-web/05.webp",
      "assets/img/projects/yafrank-web/06.webp",
      "assets/img/projects/yafrank-web/07.webp",
      "assets/img/projects/yafrank-web/08.webp",
      "assets/img/projects/yafrank-web/01.webp"
    ],
    coverAspect: "16/10",
    links: {
      repo: "https://github.com/juanchocce/Sistema-ERP-Restaurante",
      demo: null
    }
  },
  {
    id: "fambill-proptech",
    tier: "lab",
    domain: "engineering",
    isConfidential: false,
    period: {
      es: "Jul 2026 - Sep 2026",
      en: "Jul 2026 - Sep 2026"
    },
    title: {
      es: "FamBill — Plataforma SaaS de Prorrateo Financiero (PropTech)",
      en: "FamBill — PropTech Financial Proration SaaS"
    },
    subtitle: {
      es: "Motor tarifario automatizado de submedidores kWh + IGV 18% y liquidación mensual para 8 propiedades y +30 inquilinos.",
      en: "Automated kWh submeter + 18% VAT tariff engine and monthly billing settlement for 8 properties and 30+ tenants."
    },
    category: {
      es: "SaaS Financiero & Automatización",
      en: "Financial SaaS & Automation"
    },
    kpis: [
      {
        value: "-93.8%",
        label: {
          es: "Liquidación mensual (4\u00A0h\u00A0→\u00A015\u00A0min)",
          en: "Monthly settlement (4\u00A0h\u00A0→\u00A015\u00A0min)"
        }
      },
      {
        value: "100%",
        label: {
          es: "Discrepancias manuales eliminadas",
          en: "Manual discrepancies eliminated"
        }
      },
      {
        value: "8 / +30",
        label: {
          es: "Propiedades e inquilinos activos",
          en: "Active properties & tenants"
        }
      }
    ],
    problem: {
      es: "El cálculo manual de recibos compartidos, lecturas de submedidores eléctricos (kWh) e IGV del 18% en propiedades multifamiliares consumía 4 horas mensuales y generaba frecuentes discrepancias con inquilinos.",
      en: "Manual calculation of shared utility bills, electrical submeter readings (kWh), and 18% VAT across multi-tenant properties took 4 hours per month and caused frequent billing discrepancies."
    },
    architecture: {
      es: "Plataforma SaaS en Python/FastAPI y PostgreSQL con autenticación en Supabase Auth, motor determinista de prorrateo tarifario kWh + IGV 18%, historial de consumos en Chart.js e interfaz ligera en Tailwind CSS.",
      en: "SaaS platform built with Python/FastAPI and PostgreSQL using Supabase Auth, a deterministic kWh + 18% VAT proration engine, Chart.js consumption analytics, and a lightweight Tailwind CSS interface."
    },
    impact: {
      es: "Operación estable sobre 8 propiedades y +30 inquilinos activos, eliminando el 100% de discrepancias manuales y reduciendo la liquidación mensual de 4 horas a 15 minutos (-93.8%).",
      en: "Running reliably across 8 properties and 30+ active tenants, eliminating 100% of manual billing discrepancies and reducing monthly settlement time from 4 hours to 15 minutes (-93.8%)."
    },
    stack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Supabase Auth",
      "Chart.js",
      "Tailwind CSS"
    ],
    images: [],
    archFlow: ["Submedidores kWh + IGV 18%", "FastAPI + PostgreSQL", "Liquidación Chart.js"],
    archContext: {
      es: "Prorrateo automático de servicios · 8 propiedades y +30 inquilinos",
      en: "Automated utility proration · 8 properties & 30+ tenants"
    },
    coverAspect: "16/10",
    links: {
      repo: null,
      demo: null
    }
  }
];
