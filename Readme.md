# Portafolio Profesional V4 | Juan Miguel Chocce Puma

Sitio estático de portafolio profesional enfocado en **Business Intelligence, Commercial Analytics, Data Science e Ingeniería de Datos**, publicado en GitHub Pages sin frameworks ni dependencias externas.

- **Sitio en vivo:** [juanchocce.github.io](https://juanchocce.github.io/)
- **LinkedIn:** [linkedin.com/in/juanchocce](https://www.linkedin.com/in/juanchocce/)
- **Email:** [juan.choccepuma@gmail.com](mailto:juan.choccepuma@gmail.com)

---

## Características de la Arquitectura V4

- **HTML5 + CSS3 + JavaScript Vanilla (ES6 Modules):** Cero bundlers, cero `npm`, cero frameworks.
- **Sistema Dual-Theme Editorial ("Warm Charcoal + Paper"):** Modo Claro (`#F6F5F2` / `#FFFFFF`) y Modo Oscuro cálido de 4 niveles (`#12100E` / `#1C1917` / `#24201D` / `#2F2A26`), verificado sobre WCAG AA/AAA, con respeto automático a `prefers-color-scheme`.
- **Soporte Bilingüe Completo (`ES / EN`):** Diccionario centralizado en `js/lang.js` con paridad total (incluyendo metadatos, stack técnico, filtros, modal y enlace dinámico de descarga de CV en PDF).
- **Portafolio Modular de 11 Casos Técnicos (`js/data/projects.js`):**
  - **4 Casos Destacados (`featured`):** MedTargeting Perú MVP v9.1 (+ galería v1 Power BI), Global Trade Intelligence (Veritrade, NDA), Launch Analytics Systane Ultra (NDA) y Poma Consultores Legales (LegalTech 3-en-1).
  - **7 Laboratorio Técnico & Sistemas (`lab`):** NASAt .SPACE (NASA Space Apps), Tinka Analytics, Observatorio Sísmico del Perú, UNAC Data Analytics, COVID-19 Perú (MINSA), Plataforma Comercial/ERP Gastronómico y FamBill PropTech.
- **Accesibilidad y SEO Técnico:** Navegación por teclado con `:focus-visible`, modal accesible (`role="dialog"`, focus trap, `Escape`, `ArrowLeft`/`ArrowRight`), encabezados semánticos sin saltos, OpenGraph, Twitter Cards, `robots.txt`, `sitemap.xml` y JSON-LD `@graph`.

---

## Estructura del Repositorio

```text
├── index.html                   # Documento semántico principal y metadatos SEO/JSON-LD
├── style.css                    # Sistema de diseño dual-theme (IBM Plex Serif/Sans/Mono)
├── main.js                      # Orquestador ES Modules (tema, idioma, proyectos, nav, copia email)
├── robots.txt                   # Directivas de rastreo para buscadores
├── sitemap.xml                  # Mapa del sitio canónico
├── .nojekyll                    # Desactiva procesamiento Jekyll en GitHub Pages
├── .gitignore                   # Exclusión de archivos locales, borradores y reportes internos
├── js/
│   ├── data/projects.js         # Fuente única de verdad bilingüe de los 11 proyectos
│   ├── lang.js                  # Motor i18n ES/EN y paridad completa
│   ├── projects.js              # Renderizado de grillas, filtros y modal/carrusel accesible
│   └── theme.js                 # Controlador Light/Dark sincronizado con el SO
└── assets/
    ├── cv/                      # Carpeta para Juan_Chocce_CV_ES.pdf y Juan_Chocce_CV_EN.pdf
    └── img/
        ├── brand/               # favicon.svg y og-image.webp (1200x630)
        ├── profile/             # avatar.webp optimizado (800x800)
        └── projects/<slug>/     # Capturas WebP normalizadas en minúsculas (01.webp..NN.webp)
```

---

© 2026 Juan Miguel Chocce Puma · Lima, Perú.
