import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

const links = [
  { to: "/projects", label: "Projects" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

function NavItem({ to, label }) {
  return (
    <NavLink to={to} className="relative px-1 py-1 group">
      {({ isActive }) => (
        <>
          <span
            className={`text-sm tracking-tight transition-colors duration-200 ${
              isActive ? "text-ink" : "text-ink-soft group-hover:text-ink"
            }`}
          >
            {label}
          </span>
          <motion.span
            className="absolute left-0 -bottom-0.5 h-[1.5px] bg-ink"
            initial={{ width: isActive ? "100%" : "0%" }}
            animate={{ width: isActive ? "100%" : "0%" }}
            whileHover={{ width: "100%" }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          />
        </>
      )}
    </NavLink>
  );
}

export default function Navbar() {
  return (
    <header className="w-full px-6 md:px-10 pt-6">
      <div className="max-w-6xl mx-auto bg-blush rounded-xl2 px-6 md:px-8 py-5 flex items-center justify-between">
        <NavLink to="/" className="font-display text-lg md:text-xl">
          <span className="italic font-normal">Aditya</span>{" "}
          <span className="font-bold">Kumar Singh</span>
        </NavLink>
        <nav className="flex items-center gap-6 md:gap-8">
          {links.map((l) => (
            <NavItem key={l.to} {...l} />
          ))}
        </nav>
      </div>
    </header>
  );
}
