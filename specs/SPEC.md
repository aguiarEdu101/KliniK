# KliniK — Project Specification (SDD)

> This file mirrors the implementation plan. See the full spec in the conversation artifact.
> Last updated: 2026-04-19

## Summary

Landing page for **KliniK** — a fictional medical appointment scheduling company.

## Stack
- React 18 + Vite 5 + TypeScript 5.6
- TailwindCSS 3.4 + shadcn/ui
- Vitest + Testing Library

## Sections
1. Header (responsive navbar)
2. Hero (h1 + CTA + service image)
3. About (h2 + service description + image)
4. How It Works (3-step cards)
5. Testimonials (3 reviews)
6. Team (3 members with photos)
7. Contact (static form: name, email, city, state)
8. Footer (links + copyright)

## Design Tokens
- Primary: #00C853 | Secondary: #FF6B35 | Accent: #FFD700 | Info: #64B5F6
- Font: Inter, 16px, weight 400, line-height 1.5

## Versioning
- Branch: main only
- Conventional Commits
- 1 commit per feature
- Tags: v0.1.0 (setup), v1.0.0 (release)

## Deploy Target
- GitHub Pages (or Vercel/Netlify)

## Acceptance criteria:
- Minimum of 2 product/service images
- At least 2 heading levels
- Static form with: Name, Email, City, State (no backend processing)
- Create a json file with static data, mantaining the project structure.