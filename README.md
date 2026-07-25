<div align="center">
  <img src="https://raw.githubusercontent.com/cartova-app/cartova/main/logo2.png" alt="Cartova Logo" width="300"/>

  <h1>Cartova Landing</h1>
  <p><strong>The public-facing landing page and marketing site</strong></p>

  <p>
    <a href="https://cartova.dev">Website</a> •
    <a href="https://github.com/cartova-app/cartova/issues">Issues</a> •
    <a href="https://github.com/cartova-app/cartova/discussions">Community</a>
  </p>

  <p>
    <a href="https://github.com/cartova-app/landing/stargazers">
      <img src="https://img.shields.io/github/stars/cartova-app/landing?style=for-the-badge&color=FFB000" alt="Stars" />
    </a>
    <a href="https://github.com/cartova-app/landing/blob/main/LICENSE">
      <img src="https://img.shields.io/badge/License-ELv2-FFB000?style=for-the-badge" alt="License" />
    </a>
  </p>
</div>

---

> [!WARNING]
> 🚧 **Work in Progress:** Cartova is currently under heavy development. The APIs, architecture, and features are subject to change. It is **NOT** ready for production use yet. Please stay tuned for our first stable release!

## About
This repository contains the primary marketing and landing site for the Cartova ecosystem, designed to introduce users and merchants to our platform.

## Software Architecture

### Core Technologies
- **Next.js (App Router):** High-speed static generation for marketing pages.
- **TypeScript:** Type-safe component development.

### Directory Structure
Designed for localization and high-conversion landing page mechanics:
- `src/app/`: Next.js routing handling the marketing funnel.
- `src/i18n/`: Internationalization layer, separating content dictionaries from UI logic to support global campaigns.
- `src/components/`: Modular marketing components (Hero sections, Feature lists, Testimonials, CTA blocks).
- `src/lib/` & `src/hooks/`: Utility functions and custom hooks for handling client-side animations, analytics, and interactivity.
- `src/providers/`: Context wrappers (e.g., theme providers, locale contexts).

### Localization Flow
Content is driven by the `src/i18n/` dictionaries, allowing the `src/app/` router to dynamically generate localized static pages without runtime overhead.

## Getting Started

### Prerequisites
- Node.js
- `pnpm`

### Installation & Execution
```bash
# 1. Clone the repository
git clone https://github.com/cartova-app/landing.git
cd landing

# 2. Install dependencies
pnpm install

# 3. Start the development server
pnpm dev
```

## License

Cartova is licensed under the **Elastic License 2.0 (ELv2)**. 

In short, you can run, modify, and host the software for your own ecommerce stores or clients. However, you **may not** offer the software to third parties as a managed service (SaaS), nor may you use it to offer a competing ecommerce builder, website builder, or software development platform. For the full legal terms, please read the [LICENSE](./LICENSE).
