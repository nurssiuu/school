# Nur Academy (`school-proj`)

Landing page for **Nur Academy**, an online language school offering courses in Chinese (from zero to HSK levels), Korean, and English.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8 (`@vitejs/plugin-react`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **UI & Icons:** Radix UI (`@radix-ui/react-dialog`, `@radix-ui/react-select`, `@radix-ui/react-checkbox`), `lucide-react`, `framer-motion`
- **State & Forms:** Zustand, React Hook Form, Zod (`@hookform/resolvers`)
- **Routing:** `react-router-dom` (installed; currently renders `HomePage` directly from `src/App.tsx`)

## Getting Started

### Prerequisites

- Node.js & npm

### Installation

```bash
npm install
```

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with HMR |
| `npm run build` | Type-check with `tsc -b` and build production assets via Vite |
| `npm run lint` | Run ESLint across the repository |
| `npm run preview` | Preview the production build locally |

## Project Structure

The codebase follows a Feature-Sliced Design (FSD) layout under `src/` with the `@/*` path alias mapped to `./src/*` (configured in `vite.config.ts` and `tsconfig.app.json`):

```text
src/
├── app/
│   └── styles/             # Tailwind CSS v4 entry and theme variables
├── pages/
│   └── home/               # HomePage composition
├── widgets/
│   ├── about/              # About section (template/WIP)
│   ├── consultation-modal/ # Modal wrapper for the consultation form
│   ├── cta/                # Final call-to-action section (WIP)
│   ├── faq/                # FAQ accordion section (template/WIP)
│   ├── footer/             # Site footer with navigation and contact info
│   ├── formats/            # Course formats & pricing cards (WIP)
│   ├── header/             # Sticky top navigation bar and consultation trigger
│   ├── hero/               # Main hero banner, CTAs, and stats strip
│   ├── lead-magnets/       # Lead magnet section (WIP)
│   ├── product-details/    # Platform features section (template/WIP)
│   ├── social-proof/       # Social proof section (WIP)
│   ├── testimonials/       # Student reviews section (template/WIP)
│   └── usp/                # Unique selling proposition section (WIP)
├── features/
│   └── consultation-form/  # Zustand modal store + Zod-validated request form
├── shared/
│   ├── lib/                # Classname helper (`cn`)
│   └── ui/                 # Reusable primitives (Button, Container, Modal, Section)
├── App.tsx
└── main.tsx
```

## Current Status

- `src/pages/home/HomePage.tsx` currently renders `Header`, `Hero`, `ConsultationModal`, and `Footer`.
- Additional sections (`Formats`, `Usp`, `LeadMagnets`, `SocialProof`, `ProductDetails`, `Testimonials`, `FAQ`, `CallToAction`) are imported in `HomePage.tsx` and commented out while transitioning from earlier English template content to the Russian Nur Academy design.
- `ConsultationForm` (`src/features/consultation-form/ui/ConsultationForm.tsx`) validates input with Zod and currently uses a mocked async submission (`setTimeout` + `alert`).
