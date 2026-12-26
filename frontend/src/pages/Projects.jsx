import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { api } from "../api";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  const [categories, setCategories] = useState(["All"]);
  const [active, setActive] = useState("All");
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getCategories().then(setCategories).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    api
      .getProjects(active)
      .then(setProjects)
      .catch(() => setProjects([]))
      .finally(() => setLoading(false));
  }, [active]);

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-10 pb-16 mt-5">
      <div className="bg-blush rounded-xl2 p-8 md:p-10 mb-6">
        <p className="font-mono text-xs text-ink-soft mb-2">// selected work</p>
        <h1 className="font-display text-4xl md:text-5xl font-bold">Projects</h1>
        <p className="text-ink-soft mt-3 max-w-lg text-[15px]">
          Backend services, RAG pipelines, agents and a bit of everything in
          between. A project can live in more than one category — a RAG
          system is still a backend project, after all.
        </p>
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((c) => {
          const isActive = active === c;
          return (
            <button
              key={c}
              onClick={() => setActive(c)}
              className="relative font-mono text-xs px-4 py-2 rounded-full"
            >
              {isActive && (
                <motion.span
                  layoutId="cat-pill"
                  className="absolute inset-0 bg-ink rounded-full"
                  transition={{ type: "spring", stiffness: 350, damping: 28 }}
                />
              )}
              <span className={`relative z-10 ${isActive ? "text-cream" : "text-ink-soft hover:text-ink"}`}>
                {c}
              </span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {!loading &&
            projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
        </motion.div>
      </AnimatePresence>

      {!loading && projects.length === 0 && (
        <p className="text-ink-soft mt-10 text-center">No projects in this category yet.</p>
      )}
    </div>
  );
}
