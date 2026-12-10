"use client";

import { useState } from "react";

interface CopyEmailButtonProps {
  email: string;
  variant?: "light" | "dark";
}

export function CopyEmailButton({ email, variant = "light" }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard permissions are restricted
      setCopied(false);
    }
  }

  const baseStyles =
    variant === "dark"
      ? "border-[#394762] bg-[#1e2a42] text-[#e5eaf5] hover:border-[#6e82f3] hover:text-white"
      : "border-[#d8d2c6] bg-[#fffdf9] text-[#141e30] hover:border-[#3b52e5] hover:text-[#3b52e5]";

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3b52e5] ${baseStyles}`}
    >
      {copied ? (
        <>
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            className="h-3.5 w-3.5 text-[#34a853]"
          >
            <path
              d="M3.5 8.5 6.5 11.5 12.5 4.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Email copied</span>
        </>
      ) : (
        <>
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            className="h-3.5 w-3.5"
          >
            <rect
              x="5.5"
              y="5.5"
              width="7.5"
              height="7.5"
              rx="1.5"
              stroke="currentColor"
              strokeWidth="1.3"
            />
            <path
              d="M10.5 5.5V4A1.5 1.5 0 0 0 9 2.5H4A1.5 1.5 0 0 0 2.5 4v5A1.5 1.5 0 0 0 4 10.5h1.5"
              stroke="currentColor"
              strokeWidth="1.3"
            />
          </svg>
          <span>Copy email</span>
        </>
      )}
    </button>
  );
}
