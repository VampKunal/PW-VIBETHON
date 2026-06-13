export default {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}", "./lib/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "SFMono-Regular"]
      },
      colors: {
        canvas: "#09090B",
        graphite: "#18181B",
        alloy: "#3F3F46",
        mist: "#F4F4F5",
        steel: "#A1A1AA",
        amber: "#EF4444",
        primary: "#EF4444"
      },
      boxShadow: {
        amber: "0 0 0 1px rgba(239,68,68,.22), 0 24px 80px rgba(239,68,68,.08)",
        redGlow: "0 0 15px rgba(239,68,68,0.25)"
      }
    }
  },
  plugins: []
};
