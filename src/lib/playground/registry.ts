/**
 * Single source of truth for the Component Test Check page.
 * Every <Demo id="..."> rendered on the page must have a matching entry here,
 * so the sidebar can show per-section progress before sections hydrate.
 */
export type DemoEntry = {
  /** Unique id, used as the localStorage key for the check status. */
  id: string;
  /** beUI component (or composition) under test. */
  name: string;
  /** Registry slug - install with `npx shadcn add @beui/<slug>`. */
  slug?: string;
};

export type SectionEntry = {
  id: string;
  title: string;
  description: string;
  demos: DemoEntry[];
};

export const SECTIONS: SectionEntry[] = [
  {
    id: "theming",
    title: "Theming",
    description: "Theme toggle (4 view-transition variants), palette presets, radius and live design tokens.",
    demos: [
      { id: "theme-toggle", name: "Theme Toggle", slug: "theme-toggle" },
      { id: "palette-lab", name: "Palette & radius lab" },
      { id: "tokens", name: "Design tokens" },
    ],
  },
  {
    id: "scroll",
    title: "Parallax & Scroll",
    description: "Scroll-linked motion: multi-layer parallax, reveal on enter, progress indicators.",
    demos: [
      { id: "parallax-layers", name: "Parallax (layers)", slug: "parallax" },
      { id: "parallax-container", name: "Parallax (contained scroll)", slug: "parallax" },
      { id: "scroll-reveal", name: "Scroll Reveal", slug: "scroll-reveal" },
      { id: "scroll-progress", name: "Scroll Progress", slug: "scroll-progress" },
    ],
  },
  {
    id: "buttons",
    title: "Buttons & Micro-interactions",
    description: "Press feedback, magnetic pull, async states and delightful one-shot interactions.",
    demos: [
      { id: "button-base", name: "Button", slug: "button-base" },
      { id: "button-magnetic", name: "Magnetic Button", slug: "button-magnetic" },
      { id: "button-stateful", name: "Stateful Button", slug: "button-stateful" },
      { id: "micro-interactions", name: "Like / Copy / Star Rating", slug: "like-button" },
      { id: "confetti", name: "Confetti", slug: "confetti" },
    ],
  },
  {
    id: "forms",
    title: "Forms & Inputs",
    description: "Form controls tested in isolation and composed into a real use case.",
    demos: [
      { id: "input", name: "Input", slug: "input" },
      { id: "select", name: "Select", slug: "select" },
      { id: "toggles", name: "Switch & Checkbox", slug: "switch" },
      { id: "range-slider", name: "Range Slider", slug: "range-slider" },
      { id: "otp-input", name: "OTP Input", slug: "otp-input" },
      { id: "color-picker", name: "Color Picker", slug: "color-picker" },
      { id: "form-use-case", name: "Use case: settings form" },
    ],
  },
  {
    id: "navigation",
    title: "Navigation",
    description: "Tabs, morphing tabs, dock and accordion.",
    demos: [
      { id: "tabs", name: "Tabs", slug: "tabs" },
      { id: "morphing-tabs", name: "Morphing Tabs", slug: "morphing-tabs" },
      { id: "dock", name: "Dock", slug: "dock" },
      { id: "accordion", name: "Bouncy Accordion", slug: "bouncy-accordion" },
    ],
  },
  {
    id: "overlays",
    title: "Overlays & Feedback",
    description: "Tooltips, drawers, command palette, toasts and the dynamic island.",
    demos: [
      { id: "tooltip", name: "Tooltip", slug: "tooltip" },
      { id: "drawer", name: "Drawer", slug: "drawer" },
      { id: "command-palette", name: "Command Palette", slug: "command-palette" },
      { id: "toast", name: "Animated Toast Stack", slug: "animated-toast-stack" },
      { id: "dynamic-island", name: "Dynamic Island", slug: "dynamic-island" },
    ],
  },
  {
    id: "typography",
    title: "Text & Numbers",
    description: "Text animation and number animation primitives.",
    demos: [
      { id: "text-shimmer", name: "Text Shimmer", slug: "text-shimmer" },
      { id: "text-reveal", name: "Text Reveal", slug: "text-reveal" },
      { id: "text-scramble", name: "Text Scramble", slug: "text-scramble" },
      { id: "numbers", name: "Animated Number & Ticker", slug: "animated-number" },
    ],
  },
  {
    id: "surfaces",
    title: "Surfaces",
    description: "Cards, 3D tilt, marquee and shader backgrounds.",
    demos: [
      { id: "card", name: "Card", slug: "card" },
      { id: "tilt-card", name: "Tilt Card", slug: "tilt-card" },
      { id: "marquee", name: "Marquee", slug: "marquee" },
      { id: "shader-background", name: "Shader Background", slug: "shader-background" },
    ],
  },
];

export const ALL_DEMOS = SECTIONS.flatMap((s) => s.demos);
