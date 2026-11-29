
"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        theme === "light"
          ? "Switch to dark mode"
          : "Switch to light mode"
      }
      title={
        theme === "light"
          ? "Switch to dark mode"
          : "Switch to light mode"
      }
      className="flex h-10 w-10 items-center justify-center rounded-xl border border-theme text-foreground transition-all duration-200 hover:bg-[var(--surface-hover)]"
    >
      {theme === "light" ? (
        <Moon size={19} strokeWidth={1.8} />
      ) : (
        <Sun size={19} strokeWidth={1.8} />
      )}
    </button>
  );
}
