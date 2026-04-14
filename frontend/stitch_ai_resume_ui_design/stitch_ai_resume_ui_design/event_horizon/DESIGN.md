# Design System Document: The Kinetic Intelligence Framework

## 1. Overview & Creative North Star
**Creative North Star: "The Luminescent Architect"**

The objective of this design system is to move beyond the cold, clinical nature of standard AI tools and instead create a digital environment that feels like a high-end editorial workspace. We are building a "Digital Architect"—a system that doesn't just process data, but curates it.

To achieve a futuristic, premium feel, we break the "standard SaaS template" by embracing **intentional asymmetry** and **tonal depth**. Rather than using rigid grids, we use breathing room (negative space) and overlapping layers to create a sense of velocity and intelligence. This system mimics the behavior of light passing through glass, using the contrast between deep obsidian voids and vibrant kinetic energy (Orange) to guide the user's eye.

---

## 2. Colors
Our palette is rooted in the depth of space, punctuated by high-energy accents.

### Core Palette
- **Primary (Kinetic Orange):** `#FFB694` (Primary) to `#FF6A00` (Container). This is our energy source. Use it sparingly for high-impact actions and data-driven insights.
- **Surface (The Void):** `#131313`. Our canvas. It provides the "infinite" depth required for a futuristic feel.
- **Tertiary (Logic Blue):** `#9CCAFF`. Used for secondary AI indicators or "processing" states to provide a cool contrast to the warm primary orange.

### The "No-Line" Rule
Standard UI relies on 1px borders. This system **prohibits** them for sectioning. 
- **Method:** Define boundaries solely through background color shifts. A `surface-container-low` (`#1C1B1B`) section sitting on a `surface` (`#131313`) background creates an organic, premium boundary that feels integrated, not "boxed in."

### Surface Hierarchy & Nesting
Treat the UI as a series of stacked, semi-translucent layers. 
1. **Base Layer:** `surface` (`#131313`) - The fundamental background.
2. **Intermediate Layer:** `surface-container-low` (`#1C1B1B`) - Used for sidebar or navigation regions.
3. **Focus Layer:** `surface-container-high` (`#2A2A2A`) - Used for the main interactive cards or resume preview areas.

### The "Glass & Gradient" Rule
Floating elements (Modals, Hover states, Tooltips) must use **Glassmorphism**. 
- **Recipe:** `surface-variant` (`#353534`) at 60% opacity + `backdrop-blur: 20px`.
- **Signature Texture:** For main CTAs, use a linear gradient from `primary` (`#FFB694`) to `primary-container` (`#FF6A00`) at a 135-degree angle. This adds a "soul" to the button that flat hex codes cannot replicate.

---

## 3. Typography
We utilize a dual-typeface system to balance technical precision with human-centric readability.

- **Display & Headlines:** **Space Grotesk**. This typeface brings a futuristic, "tech-brutalist" edge. The tight apertures and geometric forms signal intelligence.
- **Body & UI Labels:** **Manrope**. A clean, highly legible sans-serif that softens the interface, making long-form resume data easy to digest.

**The Hierarchy of Intent:**
- **Display-LG (3.5rem):** Used for "hero" AI scores or resume titles.
- **Headline-MD (1.75rem):** Used for section headers within a resume analysis.
- **Body-MD (0.875rem):** The workhorse. All resume content and descriptions.
- **Label-SM (0.6875rem):** Metadata, timestamps, and micro-copy. Always set with a slight letter-spacing (+0.02em) for a premium "editorial" feel.

---

## 4. Elevation & Depth
In this design system, height is conveyed through **Tonal Layering** rather than traditional drop shadows.

### The Layering Principle
Depth is achieved by "stacking" the surface tiers.
- **Example:** A `surface-container-lowest` (`#0E0E0E`) card placed inside a `surface-container-low` (`#1C1B1B`) section creates a "sunken" effect, perfect for input fields.
- **Example:** A `surface-container-highest` (`#353534`) card on a `surface` background creates a "raised" effect for primary content.

### Ambient Shadows
When an object must "float" (e.g., a floating action button):
- **Shadow:** `0px 24px 48px rgba(0, 0, 0, 0.4)`. 
- **The Tint:** The shadow should never be pure black; it should inherit the tone of the surface below it to simulate natural light occlusion.

### The "Ghost Border" Fallback
If a border is required for accessibility (e.g., in high-contrast modes):
- **Token:** `outline-variant` (`#5A4136`) at **15% opacity**. 
- **Rule:** Never use 100% opaque borders. The goal is a "suggestion" of an edge, not a cage.

---

## 5. Components

### Buttons
- **Primary:** High-gloss gradient (`primary` to `primary-container`). Roundedness: `full`. Text: `on-primary-fixed` (`#351000`).
- **Secondary:** `surface-container-highest` with a `Ghost Border`. No background. Text: `soft white`.
- **Tertiary:** No background, no border. Text: `primary-fixed`. Adds a "subtle glow" effect on hover using a 4px blur orange shadow.

### Input Fields
- **The "Inset" Style:** Background: `surface-container-lowest` (`#0E0E0E`). Corner radius: `md` (`0.75rem`).
- **States:** On focus, the `outline` (`#A98A7D`) appears at 30% opacity with a subtle 2px outer glow of `primary`.

### Cards & Lists
- **The No-Divider Rule:** Explicitly **forbid** the use of line dividers between list items. Use vertical white space (16px - 24px) or a background shift to `surface-container-low` on hover to separate items.
- **Contextual Cards:** For AI Resume Analysis, cards should use the `xl` (`1.5rem`) corner radius to feel approachable and modern.

### Specialized Components: "The Analysis Glow"
- **Pulse Indicator:** For active AI scanning, use a `primary` color circle with a CSS animation: `box-shadow: 0 0 0 0px rgba(255, 106, 0, 0.4);` pulsing to `20px` and `0%` opacity.
- **Glass Progress Bar:** A `surface-container-high` track with a `primary` gradient fill. The fill should have a `subtle glow` (`blur: 8px`) that bleeds slightly outside the track.

---

## 6. Do's and Don'ts

### Do:
- **Embrace Negative Space:** Give the AI's conclusions room to breathe. High-end design is defined by what you *don't* include.
- **Use "Soft White" for Text:** Use `on-surface` (`#E5E2E1`) rather than `#FFFFFF` to reduce eye strain in dark mode.
- **Layer for Importance:** Move critical AI insights to the "Highest" surface tier.

### Don't:
- **Don't use 1px solid borders:** It breaks the "Luminescent Architect" feel and makes the UI look like a legacy table.
- **Don't use harsh shadows:** Avoid high-opacity, small-radius shadows. They feel "dirty" on dark surfaces.
- **Don't over-saturate:** If 30% of the screen is Orange, nothing is important. Use Orange only for the "Path of Success."
- **Don't use standard "Gray":** Always use the `secondary` tokens which are slightly warm-toned (`#C8C6C5`) to avoid a "dead" or "muddy" interface.