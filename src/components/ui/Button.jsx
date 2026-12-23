import { Link } from "react-router-dom";

const styles = {
  primary: "bg-accent text-bg hover:opacity-90",
  secondary: "border border-line bg-surface text-ink hover:border-accent",
};

// Renders a router Link (to), a plain anchor (href) or a button.
export default function Button({ variant = "primary", to, href, className = "", children, ...rest }) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 font-semibold transition-colors ${styles[variant]} ${className}`;
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>;
  if (href) return <a href={href} className={cls} {...rest}>{children}</a>;
  return <button className={cls} {...rest}>{children}</button>;
}
