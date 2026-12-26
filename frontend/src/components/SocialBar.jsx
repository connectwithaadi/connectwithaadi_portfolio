import { motion } from "framer-motion";

const socials = [
  { label: "GitHub", href: "https://github.com/connectwithaadi" },
  { label: "Twitter", href: "https://x.com/connectwithaadi" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/connectwithaadii" },
];

export default function SocialBar({ className = "" }) {
  return (
    <div
      className={`flex items-center justify-center gap-8 md:gap-10 py-6 ${className}`}
    >
      {socials.map((s) => (
        <motion.a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs md:text-sm tracking-wide text-ink-soft"
          whileHover={{ y: -3, color: "#1C1512" }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
        >
          {s.label.toUpperCase()}
        </motion.a>
      ))}
    </div>
  );
}
