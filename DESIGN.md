# Design System — "Premium AI Dark"

This document defines the visual guidelines, design tokens, and components for the AI Buddies paid-webinar landing page funnel.

## 1. Visual Theme & Colors

- **Background**: Deep charcoal-navy (`#0A0A14`) with a custom noise overlay pattern for depth and texture (not a flat black).
- **Brand Identity Gradient**: Violet (`#7C3AED`) to Cyan (`#06B6D4`). Used for:
  - Primary CTA buttons (interactive elements)
  - Key headline accents and keyword highlights
  - Section accent borders
  - Icon strokes and custom animated gradient texts
- **Urgency Accent (Secondary)**: Electric Lime (`#BFFF3C`). Used **ONLY** for:
  - Countdown timer numbers
  - "Seats Left" badge / Counter
  - Price slash elements (e.g., ~~₹999~~ → **₹9**)
  *Rationale: The electric lime is reserved strictly for high-urgency triggers to ensure they pop visually against the brand's violet-cyan aesthetic.*
- **Text & Typography**:
  - Headings: White Heading (`#FAFAFA`) using **Space Grotesk** (Bold, tight tracking `-0.02em` to `-0.04em`).
  - Body: Muted Gray Body (`#A1A1B5`) using **Inter**.
  - Fallback: Hindi/Hinglish characters render with **Noto Sans Devanagari** fallback.

## 2. UI Layout Elements

### Glassmorphism Cards
- **Background**: `rgba(255, 255, 255, 0.04)` fill (4% opacity white).
- **Border**: `1px` gradient border (Violet-Cyan gradient starting at 30% opacity).
- **Effects**: Backdrop blur (`backdrop-blur-md` / 12px), soft gradient drop-shadow, and a gentle white/violet outer glow on hover.
- **Border Radius**: `16px` to `20px` (`rounded-2xl` / `rounded-[20px]`).

### Typography & Spacing
- **Section Spacing (Desktop)**: `96px` to `128px` padding.
- **Section Spacing (Mobile)**: `64px` padding.
- **Aesthetic Direction**: Spacious layouts with generous whitespace to convey a premium, educational brand feel. Never crowded or cramped.

## 3. Interaction & Motion Language

- **Primary CTA Button**:
  - Full violet-cyan gradient fill.
  - Generous vertical padding (`16px` / `py-4`).
  - Bold, centered text with a subtle pulsing background glow (2s animation loop, gentle and non-obtrusive).
  - Rounded-full.
  - On mobile, it persists via a **Sticky Bottom CTA Bar** for rapid registration conversion.
- **Animations (Framer Motion)**:
  - **Scroll-triggered fade-up**: Elements slide up and fade in smoothly (0.5s duration, staggered entry for sibling children).
  - **Gradient Shimmer**: Key text headers shimmer dynamically.
  - **Floating/Parallax Visuals**: Subtle floating physics on hero visuals.
  - **Prefers-Reduced-Motion**: Respects user settings and falls back to simple transitions/no-motion styles.
