import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Body face is theme-driven (--body-family in globals.css)
        sans: ["var(--body-family)", ...defaultTheme.fontFamily.sans],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // eLearnify360 brand palette
        // Theme roles (values per theme in globals.css)
        brand: {
          DEFAULT: "rgb(var(--brand) / <alpha-value>)",
          hover: "rgb(var(--brand-hover) / <alpha-value>)",
          ink: "rgb(var(--brand-ink) / <alpha-value>)",
          text: "rgb(var(--brand-text) / <alpha-value>)",
          "text-hover": "rgb(var(--brand-text-hover) / <alpha-value>)",
          tint: "rgb(var(--brand-tint) / <alpha-value>)",
          line: "rgb(var(--brand-line) / <alpha-value>)",
          accent: "rgb(var(--brand-accent) / <alpha-value>)",
        },
        focus: "rgb(var(--focus) / <alpha-value>)",
        frame: {
          mid: "rgb(var(--frame-mid) / <alpha-value>)",
          end: "rgb(var(--frame-end) / <alpha-value>)",
          glow: "rgb(var(--frame-glow) / <alpha-value>)",
        },
        signature: {
          indigo: "var(--signature-indigo)",
          violet: "var(--signature-violet)",
          fuchsia: "var(--signature-fuchsia)",
        },
        wash: {
          indigo: "var(--wash-indigo)",
          violet: "var(--wash-violet)",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        scroll: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "gallery-up": {
          from: { transform: "translateY(0)" },
          to: { transform: "translateY(-50%)" },
        },
        rise: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "none" },
        },
        "gallery-down": {
          from: { transform: "translateY(-50%)" },
          to: { transform: "translateY(0)" },
        },
      },
      animation: {
        scroll: "scroll 20s linear infinite",
        "gallery-up": "gallery-up 26s linear infinite",
        // Hero entrance: CSS, so it runs on first paint without waiting for hydration
        rise: "rise 0.6s cubic-bezier(0.22, 1, 0.36, 1) both",
        "gallery-down": "gallery-down 26s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;