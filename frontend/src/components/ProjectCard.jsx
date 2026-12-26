import { motion } from "framer-motion";

export default function ProjectCard({ project, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -6 }}
      className="group relative bg-blush-light rounded-xl2 p-6 md:p-7 flex flex-col gap-4 border border-transparent hover:border-ink/10 transition-colors duration-300"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-xl md:text-2xl font-semibold leading-tight">
          {project.title}
        </h3>
        {project.github ? (
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} on GitHub`}
            className="shrink-0 w-9 h-9 rounded-full bg-cream flex items-center justify-center"
            whileHover={{ rotate: 45, backgroundColor: "#1C1512", color: "#FDF4F1" }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H8M17 7V16" />
            </svg>
          </motion.a>
        ) : null}
      </div>

      <p className="text-sm md:text-[15px] text-ink-soft leading-relaxed">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mt-1">
        {project.categories.map((c) => (
          <span
            key={c}
            className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-salmon/40 text-ink"
          >
            {c}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 pt-1 border-t border-ink/10 mt-1 pt-3">
        {project.tech.map((t) => (
          <span key={t} className="text-xs text-ink-soft">
            {t}
            {t !== project.tech[project.tech.length - 1] ? " ·" : ""}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
