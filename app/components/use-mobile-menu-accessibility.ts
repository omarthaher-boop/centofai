"use client";

import { useEffect, useRef, type Dispatch, type SetStateAction } from "react";

export default function useMobileMenuAccessibility(
  open: boolean,
  setOpen: Dispatch<SetStateAction<boolean>>,
) {
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open || !toggleRef.current || !navRef.current) return;
    if (window.getComputedStyle(toggleRef.current).display === "none") return;

    const firstLink = navRef.current.querySelector<HTMLElement>("a[href]");
    const frame = window.requestAnimationFrame(() => firstLink?.focus());

    function handleEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setOpen(false);
      window.requestAnimationFrame(() => toggleRef.current?.focus());
    }

    document.addEventListener("keydown", handleEscape);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open, setOpen]);

  return { navRef, toggleRef };
}
