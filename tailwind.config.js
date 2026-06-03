export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}", "./content/**/*.md"],
  theme: {
    extend: {
      fontFamily: {
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"]
      },
      colors: {
        terminal: {
          black: "#080a0c",
          panel: "#0f1317",
          line: "#2a3037",
          green: "#7ee787",
          amber: "#f7c66f",
          cyan: "#82d8ff"
        }
      }
    }
  }
};
