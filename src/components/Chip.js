export function Chip({ children, accent = "default" }) {
  return <span className={`chip chip--${accent}`}>{children}</span>;
}


