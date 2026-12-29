# Cilukata — Company Profile & Product Portfolio

A bilingual (**English / Indonesian**) company profile and product portfolio website for **Cilukata**, built with **React + TypeScript + Vite** following **Atomic Design** folder architecture.

## Structure (Atomic Design)
```text
src/
├── components/
│   ├── atoms/        # Badge, Button, LangToggle
│   ├── molecules/    # FeatureCard, PillarCard, RoadmapCard, SectionHeader, StatItem, TechCard
│   ├── organisms/    # Navbar, HeroSection, MissionSection, LanguagesSection, FeaturesSection, ArchitectureSection, RoadmapSection, CtaSection, Footer
│   └── templates/    # PortfolioTemplate
├── pages/
│   └── HomePage/     # HomePage (language state & composition)
├── data/
│   └── cilukataData.ts
├── App.tsx
├── main.tsx
└── styles.css
```

## Run Locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

All curriculum counts (sections, units, lessons, exercises, dictionaries, and stroke-order data) were extracted directly from `~/Belajar/Cilukata-Web/public/data/`.
