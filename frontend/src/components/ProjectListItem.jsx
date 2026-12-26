import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function ProjectListItem({ project }) {
  return (
    <Link to="/projects" className="block">
      <motion.div
        className="flex items-center justify-between py-5 border-b border-ink/10 last:border-none"
        whileHover="hover"
        initial="rest"
        animate="rest"
      >
        <motion.span
          className="font-display text-lg"
          variants={{ rest: { x: 0 }, hover: { x: 6 } }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          {project.title}
        </motion.span>
        <motion.span
          variants={{
            rest: { opacity: 0, x: -6 },
            hover: { opacity: 1, x: 0 },
          }}
          transition={{ duration: 0.2 }}
          className="text-ink"
        >
          ↗
        </motion.span>
      </motion.div>
    </Link>
  );
}
