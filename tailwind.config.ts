import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: "#F9F7F7",
        "surface-card": "#DBE2EF",
        "surface-elevated": "#FFFFFF",
        accent: "#3F72AF",
        primary: "#3F72AF",
        "on-primary": "#FFFFFF",
        "on-surface": "#112D4E",
        "on-surface-muted": "#2E4A6B",
        outline: "#3F72AF",
        "outline-variant": "#B8C7DF",
        "foil-light": "#E5EAF2",
        "foil-mid": "#C5D0E0",
        "foil-dark": "#8A9BB5",
      },
      borderRadius: {
        sm: "8px",
        DEFAULT: "12px",
        md: "16px",
        lg: "20px",
        xl: "24px",
        full: "9999px",
      },
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        section: "56px",
        "page-margin": "24px",
      },
      fontFamily: {
        couple: ["var(--font-aref-ruqaa)", "serif"],
        display: ["var(--font-tajawal)", "sans-serif"],
        headline: ["var(--font-tajawal)", "sans-serif"],
        title: ["var(--font-tajawal)", "sans-serif"],
        body: ["var(--font-tajawal)", "sans-serif"],
        label: ["var(--font-tajawal)", "sans-serif"],
      },
      fontSize: {
        "couple-lg": ["48px", { lineHeight: "68px", fontWeight: "700" }],
        "couple-lg-mobile": ["32px", { lineHeight: "48px", fontWeight: "700" }],
        "couple-md": ["30px", { lineHeight: "44px", fontWeight: "700" }],
        "display-lg": ["36px", { lineHeight: "48px", fontWeight: "700" }],
        "display-lg-mobile": ["28px", { lineHeight: "38px", fontWeight: "700" }],
        "headline-lg": ["26px", { lineHeight: "36px", fontWeight: "700" }],
        "headline-md": ["22px", { lineHeight: "32px", fontWeight: "700" }],
        "title-lg": ["18px", { lineHeight: "28px", fontWeight: "700" }],
        "title-md": ["16px", { lineHeight: "24px", fontWeight: "500" }],
        "body-lg": ["16px", { lineHeight: "28px", fontWeight: "400" }],
        "body-md": ["14px", { lineHeight: "24px", fontWeight: "400" }],
        "label-lg": ["15px", { lineHeight: "22px", fontWeight: "700" }],
        "label-md": ["13px", { lineHeight: "18px", fontWeight: "500" }],
        "label-sm": ["12px", { lineHeight: "16px", fontWeight: "500" }],
      },
      transitionDuration: {
        "state-change": "180ms",
        "surface-enter": "350ms",
      },
      transitionTimingFunction: {
        "state-change": "ease-out",
        "surface-enter": "cubic-bezier(0.2, 0, 0, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
