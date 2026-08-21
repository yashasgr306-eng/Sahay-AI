/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            "colors": {
                "on-error-container": "#93000a",
                "surface-container-highest": "#d3e4fe",
                "on-secondary-fixed": "#131b2e",
                "error-container": "#ffdad6",
                "on-tertiary-fixed": "#191c1e",
                "surface-container-low": "#eff4ff",
                "secondary-container": "#dae2fd",
                "on-primary-fixed": "#00174b",
                "on-tertiary": "#ffffff",
                "inverse-surface": "#213145",
                "primary-container": "#2563eb",
                "outline": "#737686",
                "error-red": "#DC2626",
                "surface-container-lowest": "#ffffff",
                "error": "#ba1a1a",
                "tertiary-container": "#6b6e70",
                "on-error": "#ffffff",
                "secondary": "#565e74",
                "outline-variant": "#c3c6d7",
                "success-green": "#059669",
                "warning-amber": "#D97706",
                "on-background": "#0b1c30",
                "primary-fixed-dim": "#b4c5ff",
                "surface-container": "#e5eeff",
                "on-primary": "#ffffff",
                "surface-tint": "#0053db",
                "tertiary-fixed-dim": "#c4c7c9",
                "tertiary": "#525657",
                "primary": "#004ac6",
                "primary-fixed": "#dbe1ff",
                "on-primary-fixed-variant": "#003ea8",
                "on-primary-container": "#eeefff",
                "secondary-fixed-dim": "#bec6e0",
                "on-surface": "#0b1c30",
                "on-secondary-container": "#5c647a",
                "background": "#f8f9ff",
                "surface-bright": "#f8f9ff",
                "surface-container-high": "#dce9ff",
                "info-sky": "#0EA5E9",
                "on-secondary-fixed-variant": "#3f465c",
                "on-tertiary-container": "#eff1f3",
                "inverse-on-surface": "#eaf1ff",
                "inverse-primary": "#b4c5ff",
                "surface-dim": "#cbdbf5",
                "on-tertiary-fixed-variant": "#444749",
                "surface": "#f8f9ff",
                "surface-variant": "#d3e4fe",
                "on-surface-variant": "#434655",
                "tertiary-fixed": "#e0e3e5",
                "secondary-fixed": "#dae2fd",
                "on-secondary": "#ffffff"
            },
            "borderRadius": {
                "DEFAULT": "0.25rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "full": "9999px"
            },
            "spacing": {
                "margin-mobile": "20px",
                "gutter-mobile": "16px",
                "base": "4px",
                "gutter-desktop": "24px",
                "margin-desktop": "48px",
                "container-max": "1280px"
            },
            "fontFamily": {
                "label-sm": ["Inter", "sans-serif"],
                "body-md": ["Inter", "sans-serif"],
                "label-md": ["Inter", "sans-serif"],
                "body-lg": ["Inter", "sans-serif"],
                "display-lg": ["Plus Jakarta Sans", "sans-serif"],
                "headline-lg": ["Plus Jakarta Sans", "sans-serif"],
                "headline-md": ["Plus Jakarta Sans", "sans-serif"],
                "title-lg": ["Plus Jakarta Sans", "sans-serif"],
                "headline-lg-mobile": ["Plus Jakarta Sans", "sans-serif"],
                "body-sm": ["Inter", "sans-serif"]
            },
            "fontSize": {
                "label-sm": ["12px", { "lineHeight": "16px", "fontWeight": "500" }],
                "body-md": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                "label-md": ["14px", { "lineHeight": "20px", "letterSpacing": "0.05em", "fontWeight": "600" }],
                "body-lg": ["18px", { "lineHeight": "28px", "fontWeight": "400" }],
                "display-lg": ["48px", { "lineHeight": "60px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                "headline-lg": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "700" }],
                "headline-md": ["24px", { "lineHeight": "32px", "fontWeight": "600" }],
                "title-lg": ["20px", { "lineHeight": "28px", "fontWeight": "600" }],
                "headline-lg-mobile": ["28px", { "lineHeight": "36px", "fontWeight": "700" }],
                "body-sm": ["14px", { "lineHeight": "20px", "fontWeight": "400" }]
            },
            "keyframes": {
                "float": {
                    "0%, 100%": { transform: "translateY(0)" },
                    "50%": { transform: "translateY(-10px)" },
                },
                "pulse-glow": {
                    "0%, 100%": { opacity: 1, filter: "brightness(1)" },
                    "50%": { opacity: 0.8, filter: "brightness(1.2)" },
                },
                "fade-in-up": {
                    "0%": { opacity: 0, transform: "translateY(20px)" },
                    "100%": { opacity: 1, transform: "translateY(0)" },
                },
                "shimmer": {
                    "0%": { transform: "translateX(-100%)" },
                    "100%": { transform: "translateX(100%)" },
                }
            },
            "animation": {
                "float": "float 6s ease-in-out infinite",
                "pulse-glow": "pulse-glow 3s ease-in-out infinite",
                "fade-in-up": "fade-in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
                "shimmer": "shimmer 2.5s infinite"
            }
        }
    },
    plugins: [],
};
