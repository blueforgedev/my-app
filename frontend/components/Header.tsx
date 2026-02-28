"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-slate-900 shadow-md">
      <nav className="container-fluid py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-bold text-blue-600 dark:text-blue-400"
        >
          MyApp
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex flex-col gap-1.5 cursor-pointer"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          <span
            className={`h-1 w-6 bg-slate-900 dark:bg-white transition-transform ${mobileMenuOpen ? "rotate-45 translate-y-2" : ""}`}
          ></span>
          <span
            className={`h-1 w-6 bg-slate-900 dark:bg-white transition-opacity ${mobileMenuOpen ? "opacity-0" : ""}`}
          ></span>
          <span
            className={`h-1 w-6 bg-slate-900 dark:bg-white transition-transform ${mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}`}
          ></span>
        </button>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-8">
          <li>
            <Link
              href="/"
              className="text-slate-700 dark:text-slate-300 hover:text-blue-600 transition-colors"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/features"
              className="text-slate-700 dark:text-slate-300 hover:text-blue-600 transition-colors"
            >
              Features
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              className="text-slate-700 dark:text-slate-300 hover:text-blue-600 transition-colors"
            >
              About
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              className="text-slate-700 dark:text-slate-300 hover:text-blue-600 transition-colors"
            >
              Contact
            </Link>
          </li>
        </ul>
      </nav>

      {/* Mobile Navigation */}
      <nav
        className={`md:hidden overflow-hidden transition-all duration-300 ${mobileMenuOpen ? "max-h-64" : "max-h-0"}`}
      >
        <ul className="container-fluid py-4 flex flex-col gap-4 bg-slate-50 dark:bg-slate-800">
          <li>
            <Link
              href="/"
              className="text-slate-700 dark:text-slate-300 hover:text-blue-600 transition-colors"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/features"
              className="text-slate-700 dark:text-slate-300 hover:text-blue-600 transition-colors"
            >
              Features
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              className="text-slate-700 dark:text-slate-300 hover:text-blue-600 transition-colors"
            >
              About
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              className="text-slate-700 dark:text-slate-300 hover:text-blue-600 transition-colors"
            >
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
