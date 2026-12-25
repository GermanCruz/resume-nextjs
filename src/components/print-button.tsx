"use client";

import { useEffect } from "react";

// Open every collapsed section before printing so the PDF has everything,
// then restore what the visitor had open.
function openAll() {
  const closed = Array.from(
    document.querySelectorAll<HTMLDetailsElement>("details:not([open])"),
  );
  closed.forEach((d) => (d.open = true));
  return () => closed.forEach((d) => (d.open = false));
}

export const OpenSectionsForPrint = () => {
  useEffect(() => {
    let restore: (() => void) | null = null;
    const before = () => {
      restore = openAll();
    };
    const after = () => {
      restore?.();
      restore = null;
    };
    window.addEventListener("beforeprint", before);
    window.addEventListener("afterprint", after);
    return () => {
      window.removeEventListener("beforeprint", before);
      window.removeEventListener("afterprint", after);
    };
  }, []);
  return null;
};

export const PrintButton = () => {
  return (
    <button
      type="button"
      className="link-button"
      onClick={() => window.print()}
    >
      save as pdf
    </button>
  );
};
