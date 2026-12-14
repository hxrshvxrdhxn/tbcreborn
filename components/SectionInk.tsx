import React from "react";

interface SectionInkProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  "aria-labelledby"?: string;
}

/* A dark band. The gradient and grain come from the section.bg-forest rule in globals.css. */
export default function SectionInk({ children, className = "", id, ...rest }: SectionInkProps) {
  return (
    <section id={id} aria-labelledby={rest["aria-labelledby"]} className={`relative bg-forest text-white overflow-hidden ${className}`}>
      <div className="relative py-s7">{children}</div>
    </section>
  );
}
