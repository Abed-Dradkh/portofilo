```markdown
# Design System Strategy: The Precision Monolith

## 1. Overview & Creative North Star
**Creative North Star: The Precision Monolith**
This design system moves away from the "template-heavy" look of typical engineering portfolios. Instead, it adopts the aesthetic of high-end architectural journals and premium fintech products. The goal is to present Abdel Rahman Dradkh not just as a coder, but as an architect of digital systems. 

The system breaks the rigid grid through **Intentional Asymmetry**. We utilize overlapping containers, generous "breathing room" (whitespace), and a high-contrast typography scale to create a rhythmic, editorial flow. By leaning into tonal depth rather than structural lines, the UI feels expansive and sophisticated.

---

## 2. Colors & Surface Philosophy
The palette is rooted in deep, professional foundations with a "Technical Amber" accent to highlight precision.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders to define sections. 
*   **Method:** Boundaries must be established through background color shifts. For example, a `surface-container-low` section should sit directly against a `surface` background. 
*   **Intent:** This creates a seamless, fluid experience that feels like a single cohesive canvas rather than a series of disconnected boxes.

### Surface Hierarchy & Nesting
Treat the UI as a physical stack of materials. Use the `surface-container` tiers to create depth:
1.  **Base Layer:** `surface` (#0b1326) — The "floor" of the application.
2.  **Section Layer:** `surface-container-low` (#131b2e) — Used for large content areas or grouping related components.
3.  **Component Layer:** `surface-container-high` (#222a3d) — Used for cards and interactive elements to make them "pop" from the section.

### The "Glass & Gradient" Rule
To inject "soul" into the technical aesthetic:
*   **Glassmorphism:** Floating elements (like the Language Switcher or Navigation Bar) must use semi-transparent `surface-variant` with a `backdrop-blur` of 12px–20px.
*   **Signature Textures:** Use subtle linear gradients for primary CTAs, transitioning from `primary` (#bec6e0) to `primary-container` (#0f172a) at a 135-degree angle.

---

## 3. Typography: Editorial Authority
The system pairs the geometric authority of **Manrope** with the neutral, high-utility of **Inter**.

*   **Display & Headlines (Manrope):** These are the "hooks." Use `display-lg` for hero statements. The wide apertures of Manrope convey a modern, startup-centric confidence.
*   **Body & Titles (Inter):** Inter is used for the "logic." Its high x-height ensures readability in both English and Arabic (RTL).
*   **RTL Optimization:** For Arabic text, increase the `line-height` by 15% compared to the English counterpart to accommodate the calligraphic nature of the script.

---

## 4. Elevation & Depth
We define hierarchy through **Tonal Layering** rather than traditional drop shadows.

*   **The Layering Principle:** Place a `surface-container-lowest` card on a `surface-container-low` section. This "recessed" look suggests technical precision.
*   **Ambient Shadows:** If a shadow is required for a floating state, use a "Tinted Ambient" shadow:
    *   Blur: 32px | Opacity: 6% | Color: Derived from `primary` (a soft blue-tinted shadow).
*   **The "Ghost Border" Fallback:** If a container requires more definition for accessibility, use the `outline-variant` token at **15% opacity**. Never use 100% opaque borders.

---

## 5. Components

### Layered Cards
*   **Styling:** No borders. Use `surface-container-highest` for the background.
*   **Interaction:** On hover, the card should shift to `surface-bright` and lift slightly using an Ambient Shadow.
*   **Content:** Avoid dividers. Separate header and body text using the spacing scale (e.g., `24px` gap).

### The Language Switcher (Prominent)
*   **Visuals:** A glassmorphic pill shape using `surface-variant` with 40% opacity. 
*   **Typography:** Use `label-md` in Inter.
*   **State:** The active language should be highlighted with the `tertiary` (Amber) color to ensure it is the most visible utility on the page.

### Clean Timeline Elements
*   **Structure:** A vertical line using the `outline-variant` at 20% opacity.
*   **Markers:** Use the `tertiary` (Amber) color for the "current" role marker and `primary` for historical markers.
*   **RTL:** Ensure the timeline flips horizontally, with markers appearing on the right side for Arabic layouts.

### Grouped Skill Tags
*   **Styling:** Use `secondary-container` for the background and `on-secondary-container` for text.
*   **Shape:** Apply `rounded-full` for a modern, friendly tech aesthetic.
*   **Clustering:** Group tags by "Expertise Area" using `title-sm` headings to provide context.

### Input Fields & Buttons
*   **Primary Button:** Gradient fill (`primary` to `primary-container`), white text (`on-primary`), `rounded-md`.
*   **Input Fields:** `surface-container-lowest` fill. Use a `tertiary` (Amber) 2px bottom-bar for the focus state rather than a full-box outline.

---

## 6. Do's and Don'ts

### Do
*   **Do** use asymmetrical layouts where the text is weighted to one side and imagery/code blocks overlap the margin.
*   **Do** prioritize vertical whitespace over lines. If in doubt, double the padding.
*   **Do** ensure all icons are "Line Art" style with a 1.5px stroke weight to match the `outline` tokens.

### Don't
*   **Don't** use pure black (#000000). Always use the `surface` deep blue-charcoal for shadows and backgrounds.
*   **Don't** use standard "Material Design" ripples. Use soft opacity fades (0.1s ease-in-out) for hover states.
*   **Don't** mix font weights in a single sentence. Use color (e.g., `tertiary`) to create emphasis instead of **bolding**.

---

## 7. Token Reference Summary
*   **Primary Accent:** `#bec6e0` (Silver Blue)
*   **Functional Accent:** `#e6c529` (Technical Amber)
*   **Main Surface:** `#0b1326` (Deep Navy Charcoal)
*   **Corner Radius:** `xl` (0.75rem) for main cards; `full` for tags.
*   **Line Height:** 1.6 for body text to ensure high-end editorial readability.```