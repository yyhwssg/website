import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { ink: "#071624", blue: "#155EEF", sky: "#E9F1FF", mist: "#F4F7FA", line: "#DCE3EA" },
      maxWidth: { site: "1320px" },
      boxShadow: { card: "0 16px 40px rgba(7,22,36,.07)" }
    }
  },
  plugins: []
};
export default config;
