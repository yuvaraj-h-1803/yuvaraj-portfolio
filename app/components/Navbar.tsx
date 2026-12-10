"use client";

import Link from "next/link";
import { useState } from "react";
import { profile } from "../project-data";

interface NavbarProps {
  basePath?: string;
}

const navItems = [
  { label: "Work", hash: "#work" },
  { label: "Experience", hash: "#experience" },
  { label: "Skills", hash: "#skills" },
  { label: "Background", hash: "#background" },
  { label: "Contact", hash: "#contact" },
];

export function Navbar({ basePath = "" }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const hrefFor = (hash: string) => (basePath ? `${basePath}${hash}` : hash);

  return (
    <header className="sticky top-0 z-40 border-b border-[#e5e0d5]/90 bg-[#faf8f4]/85 backdrop-blur-md">
      <nav
        className="mx-auto flex h-[74px] max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12"
        aria-label="Main navigation"
      >
        <Link
          href={basePath ? `${basePath}#home` : "#home"}
          className="group inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3b52e5]"
          aria-label="Yuvaraj H home"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#141e30] font-serif text-base font-medium text-[#faf8f4] transition-transform duration-200 group-hover:-translate-y-0.5">
            Y
          </span>
          <span className="font-serif text-[21px] tracking-tight text-[#141e30]">
            Yuvaraj H
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.hash}
              href={hrefFor(item.hash)}
              className="text-sm font-medium text-[#5a6478] transition-colors hover:text-[#3b52e5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3b52e5]"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full border border-[#d8d2c6] bg-[#fffdf9] px-3.5 py-2 text-xs font-medium text-[#141e30] transition-colors hover:border-[#3b52e5] hover:text-[#3b52e5] lg:inline-flex"
          >
            LinkedIn
          </a>
          <a
            href={profile.coverLetterPath}
            download={profile.coverLetterDownloadName}
            className="hidden items-center gap-1.5 rounded-full border border-[#d8d2c6] bg-[#fffdf9] px-3.5 py-2 text-xs font-medium text-[#141e30] transition-colors hover:border-[#3b52e5] hover:text-[#3b52e5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3b52e5] sm:inline-flex"
          >
            <span>Cover Letter</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              fill="none"
              className="h-3.5 w-3.5"
            >
              <path
                d="M8 2.5v7.5m0 0 3-3m-3 3-3-3M3 12.5h10"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <a
            href={profile.resumePath}
            download={profile.resumeDownloadName}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#141e30] px-4 py-2 text-xs font-medium text-[#faf8f4] transition-all hover:bg-[#2a3b5c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3b52e5]"
          >
            <span>Resume</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              fill="none"
              className="h-3.5 w-3.5"
            >
              <path
                d="M8 2.5v7.5m0 0 3-3m-3 3-3-3M3 12.5h10"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#d8d2c6] bg-[#fffdf9] text-[#141e30] transition-colors hover:border-[#141e30] md:hidden"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              className="h-4 w-4"
            >
              {menuOpen ? (
                <path
                  d="M5 5l10 10M15 5 5 15"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M3.5 6h13M3.5 10h13M3.5 14h13"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="border-t border-[#e5e0d5] bg-[#faf8f4] px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.hash}
                href={hrefFor(item.hash)}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-[#141e30] transition-colors hover:bg-[#efece4]"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={profile.coverLetterPath}
              download={profile.coverLetterDownloadName}
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-2 py-1.5 text-sm font-medium text-[#141e30] transition-colors hover:bg-[#efece4]"
            >
              Download Cover Letter ↓
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-2 py-1.5 text-sm font-medium text-[#3b52e5]"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
