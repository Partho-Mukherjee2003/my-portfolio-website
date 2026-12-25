"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { FiMoon, FiSun } from "react-icons/fi";

type Theme = "light" | "dark";

const subscribeToTheme = (onStoreChange: () => void) => {
  window.addEventListener("portfolio-theme-change", onStoreChange);
  window.addEventListener("storage", onStoreChange);

  return () => {
    window.removeEventListener("portfolio-theme-change", onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
};

const getSavedTheme = (): Theme =>
  localStorage.getItem("portfolio-theme") === "dark" ? "dark" : "light";

const getServerTheme = (): Theme => "light";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getSavedTheme,
    getServerTheme,
  );

  const isDark = theme === "dark";

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle("dark", isDark);
  }, [theme, isDark]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleTheme = () => {
    const nextTheme: Theme = isDark ? "light" : "dark";

    localStorage.setItem("portfolio-theme", nextTheme);
    window.dispatchEvent(new Event("portfolio-theme-change"));
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b backdrop-blur transition-colors duration-200 ${
        isDark
          ? "border-white/10 bg-[#222629]/90"
          : "border-[#373067]/10 bg-[#F7F1E7]/90"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Logo */}
        <Link
          href="/"
          onClick={() => setIsOpen(false)}
          className={`cursor-pointer rounded text-2xl font-semibold tracking-tight transition-colors duration-200 ${
            isDark ? "text-[#F7F3EA]" : "text-[#373067]"
          }`}
        >
          Partho
          <span className={isDark ? "text-[#247DFF]" : "text-[#F1C84D]"}>
            .
          </span>
        </Link>

        <div className="flex items-center gap-3 sm:gap-5">
          {/* Desktop buttons */}
          <div className="hidden items-center gap-8 lg:flex">
            <Link
              href="/about"
              className={`group relative cursor-pointer py-1 text-[15px] font-medium transition-colors duration-200 ${
                isDark
                  ? "text-[#F7F3EA] hover:text-[#247DFF]"
                  : "text-[#373067]"
              }`}
            >
              About
              <span
                aria-hidden="true"
                className={`absolute -bottom-0.5 left-0 h-0.5 w-full origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 ${
                  isDark ? "bg-[#247DFF]" : "bg-[#F1C84D]"
                }`}
              />
            </Link>

            <Link
              href="/#projects"
              className={`group relative cursor-pointer py-1 text-[15px] font-medium transition-colors duration-200 ${
                isDark
                  ? "text-[#F7F3EA] hover:text-[#247DFF]"
                  : "text-[#373067]"
              }`}
            >
              Projects
              <span
                aria-hidden="true"
                className={`absolute -bottom-0.5 left-0 h-0.5 w-full origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 ${
                  isDark ? "bg-[#247DFF]" : "bg-[#F1C84D]"
                }`}
              />
            </Link>

            <a
              href="/Pictures/Partho_Mukherjee_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className={`cursor-pointer rounded-full px-5 py-2 text-[15px] font-medium transition-opacity duration-200 hover:opacity-90 ${
                isDark
                  ? "bg-[#247DFF] text-white"
                  : "bg-[#F1C84D] text-[#373067]"
              }`}
            >
              Resume
            </a>
          </div>

          {/* Theme toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-colors duration-200 ${
              isDark
                ? "border-white/15 text-[#F7F3EA] hover:bg-white/5"
                : "border-[#373067]/20 text-[#373067] hover:bg-[#373067]/5"
            }`}
          >
            {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>

          {/* Hamburger button */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className={`relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-md transition-colors duration-200 lg:hidden ${
              isDark ? "text-[#F7F3EA]" : "text-[#373067]"
            }`}
          >
            <span
              aria-hidden="true"
              className={`absolute h-0.5 w-6 rounded bg-current transition-all duration-300 ${
                isOpen ? "rotate-45" : "-translate-y-2"
              }`}
            />
            <span
              aria-hidden="true"
              className={`absolute h-0.5 w-6 rounded bg-current transition-all duration-300 ${
                isOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              aria-hidden="true"
              className={`absolute h-0.5 w-6 rounded bg-current transition-all duration-300 ${
                isOpen ? "-rotate-45" : "translate-y-2"
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`grid transition-all duration-300 ease-out lg:hidden ${
          isDark ? "bg-[#222629]" : "bg-[#F7F1E7]"
        } ${
          isOpen
            ? `grid-rows-[1fr] opacity-100 ${
                isDark
                  ? "border-t border-white/10"
                  : "border-t border-[#373067]/10"
              }`
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <ul className="overflow-hidden">
          <li>
            <Link
              href="/#about"
              onClick={() => setIsOpen(false)}
              tabIndex={isOpen ? 0 : -1}
              className={`block cursor-pointer px-6 py-3.5 text-base font-medium ${
                isDark ? "text-[#F7F3EA]" : "text-[#373067]"
              }`}
            >
              About
            </Link>
          </li>
          <li>
            <Link
              href="/#projects"
              onClick={() => setIsOpen(false)}
              tabIndex={isOpen ? 0 : -1}
              className={`block cursor-pointer px-6 py-3.5 text-base font-medium ${
                isDark ? "text-[#F7F3EA]" : "text-[#373067]"
              }`}
            >
              Projects
            </Link>
          </li>
          <li className="px-6 pt-1 pb-5">
            <a
              href="/Pictures/Partho_Mukherjee_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              onClick={() => setIsOpen(false)}
              tabIndex={isOpen ? 0 : -1}
              className={`inline-flex cursor-pointer rounded-full px-5 py-2.5 text-base font-medium transition-opacity duration-200 hover:opacity-90 ${
                isDark
                  ? "bg-[#247DFF] text-white"
                  : "bg-[#F1C84D] text-[#373067]"
              }`}
            >
              Resume
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default NavBar;
