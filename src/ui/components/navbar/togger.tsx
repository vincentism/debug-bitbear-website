"use client";

import Link from "next/link";
import { useState } from "react";

interface props {
  links: { name: string; url: string }[];
}

export default function ThemeIcon(props: props) {
  const [toggerState, setToggerState] = useState(false);

  const onTogger = function () {
    const toggler = document.getElementById("navbarIcon-toggler");
    const closer = document.getElementById("navbarIcon-close");
    const navbarLinks = document.getElementById(
      "navbar-collapse-with-animation"
    );
    if (toggerState) {
      toggler.classList.remove("hidden");
      closer.classList.add("hidden");
      navbarLinks.classList.add("hidden");

      setToggerState(false);
    } else {
      toggler.classList.add("hidden");
      closer.classList.remove("hidden");
      navbarLinks.classList.remove("hidden");
      setToggerState(true);
    }
  };

  return (
    <>
      <button
        onClick={onTogger}
        type="button"
        className="hs-collapse-toggle flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold text-neutral-600 transition duration-300 hover:bg-neutral-200 disabled:pointer-events-none disabled:opacity-50 dark:text-neutral-400 dark:hover:bg-neutral-700 dark:focus:outline-none"
        data-hs-collapse="#navbar-collapse-with-animation"
        aria-controls="navbar-collapse-with-animation"
        aria-label="Toggle navigation"
      >
        <svg
          id="navbarIcon-toggler"
          className="h-[1.25rem] w-[1.25rem] flex-shrink-0 hs-collapse-open:hidden"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <line x1="3" x2="21" y1="6" y2="6"></line>
          <line x1="3" x2="21" y1="12" y2="12"></line>
          <line x1="3" x2="21" y1="18" y2="18"></line>
        </svg>
        <svg
          id="navbarIcon-close"
          className="hidden h-[1.25rem] w-[1.25rem] flex-shrink-0 hs-collapse-open:block"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M18 6 6 18"></path>
          <path d="m6 6 12 12"></path>
        </svg>
      </button>
    </>
  );
}
