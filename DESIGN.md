# Design System: CoderRPG

## 1. Visual Theme & Atmosphere
CoderRPG feels like a disciplined RPG command room for learning code: dark zinc surfaces, amber mastery signals, precise graph lines, and cinematic motion. Density is balanced at 6/10, variance is asymmetric at 8/10, and motion is choreographed at 7/10. The interface should feel like a serious tool with game progression, not a toy dashboard.

## 2. Color Palette & Roles
- **Deep Zinc Canvas** (#09090B) - Primary app background, never pure black.
- **Raised Graphite** (#18181B) - Panels, editor shells, and tree controls.
- **Mist Text** (#F4F4F5) - Primary text.
- **Steel Text** (#A1A1AA) - Secondary copy, helper text, metadata.
- **Line Alloy** (#3F3F46) - Borders, graph strokes, dividers.
- **Quest Amber** (#D99A2B) - Single accent for CTAs, XP, active nodes, and focus rings.

## 3. Typography Rules
- **Display:** Geist - controlled `clamp()` sizes, tight tracking, 2-3 line headlines only.
- **Body:** Geist - relaxed leading, max 65 characters per paragraph.
- **Mono:** Geist Mono - code, XP numbers, queue status, diagnostics.
- **Banned:** Inter, generic serif fonts, neon purple/blue gradients, fake round stats.

## 4. Component Stylings
* **Buttons:** Flat amber primary with charcoal text, ghost buttons with alloy borders. Active state translates down by 1px.
* **Cards:** Used only for repeated challenges, achievements, and quest items. Radius stays 8px. No nested cards.
* **Inputs:** Label above, error below, amber focus ring. Editor and chat fields use clear monospace boundaries.
* **Skill Nodes:** Circular or hex-feeling nodes with state-specific border and fill: locked, available, progress, mastered.
* **Loaders:** Skeleton bars matching layout dimensions. No circular spinners.
* **Errors:** Inline, precise, recoverable language.

## 5. Layout Principles
Grid-first responsive architecture with asymmetric hero and full-width operational dashboard. Mobile collapses to one column below 768px. No horizontal scroll. React Flow fills its own bounded panel; Monaco fills its own bounded editor region. Avoid overlapping content except intentional GSAP card stacking in its own isolated section.

## 6. Motion & Interaction
Use Framer Motion for mount/click transitions and GSAP for scroll-driven pinning, parallax, and stacked cards. Animate only transform and opacity. Skill nodes pulse gently when available. Diagnosis hints appear as compact event toasts and mentor cards.

## 7. Anti-Patterns
No emojis. No Inter. No pure black. No neon outer glows. No excessive gradient text. No custom cursors. No generic three-card feature row. No placeholder names like John Doe or Acme. No direct solutions in hints. No client-side service keys. No direct user-code execution.
