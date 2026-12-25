"use client";

export const PrintButton = () => {
  return (
    <button type="button" className="link-button" onClick={() => window.print()}>
      save as pdf
    </button>
  );
};
