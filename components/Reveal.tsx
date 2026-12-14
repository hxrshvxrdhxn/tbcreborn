interface RevealProps {
  children: React.ReactNode;
  width?: "fit-content" | "100%";
  delay?: number;
  yOffset?: number;
  className?: string;
}

// Content used to fade up as it scrolled into view. That hid text until scripts ran and made the
// site feel templated, so every block now renders at once. The wrapper stays so existing pages
// keep their layout; delay and yOffset are accepted and ignored.
export default function Reveal({ children, width = "100%", className = "" }: RevealProps) {
  return (
    <div data-reveal style={{ position: "relative", width }} className={className}>
      {children}
    </div>
  );
}
