"use client";

import { useTheme } from "./ThemeProvider";

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();

  return (
    <button
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className="relative flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200"
      style={{
        background: "var(--bg-muted)",
        color: "var(--text-secondary)",
        border: "1px solid var(--border)",
      }}
    >
      {/* Track */}
      <span
        className="relative inline-flex items-center w-10 h-[22px] rounded-full transition-colors duration-300"
        style={{ background: theme === "dark" ? "var(--sage)" : "var(--border)" }}
      >
        {/* Thumb */}
        <span
          className="absolute w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-300"
          style={{
            transform: theme === "dark" ? "translateX(20px)" : "translateX(3px)",
          }}
        />
      </span>
      <span className="text-[13px] w-10 text-left" style={{ color: "var(--text-secondary)" }}>
        {theme === "dark" ? "Dark" : "Light"}
      </span>
    </button>
  );
}
