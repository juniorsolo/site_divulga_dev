# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Landing page para divulgar serviços de criação e implantação de sites.

## Stack

- **HTML5 + CSS3 + Vanilla JS** — sem frameworks, sem build tools, abre direto no browser
- **Fontes:** Google Fonts CDN — Plus Jakarta Sans, Inter, JetBrains Mono
- **Ícones:** Font Awesome 6 Free via CDN
- **Logos de tech:** Devicons via CDN
- **Módulos JS:** `<script type="module">`

## Estrutura

```
site_divulga_dev/
├── index.html
├── css/
│   ├── reset.css, tokens.css, base.css, layout.css, animations.css
│   ├── nav.css, hero.css, services.css, process.css, tech.css
│   ├── portfolio.css, testimonials.css, contact.css, footer.css
│   ├── whatsapp.css, modal.css
└── js/
    ├── main.js       ← entry point (ES module)
    ├── nav.js
    ├── hero.js       ← canvas particles + rotating phrases
    └── scroll.js     ← Intersection Observer
```

## Testar

Abrir `index.html` diretamente no browser (sem servidor necessário).
Número do WhatsApp placeholder: `5511999999999` — trocar em `index.html` (5 ocorrências).
