import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", sm: "1.5rem", lg: "2rem" },
      screens: { "2xl": "1320px" },
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        // Georgia ships with every OS: an editorial serif at zero download cost.
        editorial: ["Georgia", "'Times New Roman'", "serif"],
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: "hsl(var(--card))",
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: "hsl(var(--secondary))",
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        border: "hsl(var(--border))",
        ring: "hsl(var(--ring))",
      },
      backgroundImage: {
        spotlight: "radial-gradient(ellipse 80% 60% at 50% 0%, hsl(44 93% 63% / 0.08), transparent 70%)",
        "spotlight-bottom": "radial-gradient(ellipse 70% 50% at 50% 100%, hsl(335 100% 65% / 0.07), transparent 70%)",
      },
    },
  },
  plugins: [],
} satisfies Config;
