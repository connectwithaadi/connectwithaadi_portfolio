import profileImage from "./profile.png";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { api } from "../api";
import NodeOrbit from "../components/NodeOrbit";
import ProjectListItem from "../components/ProjectListItem";
import ExperienceTimeline from "../components/ExperienceTimeline";

export default function Home() {
  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    api.getProfile().then(setProfile).catch(() => {});
    api.getProjects().then((p) => setProjects(p.slice(0, 4))).catch(() => {});
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-10 pb-10">
      <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_0.9fr] gap-5 mt-5">

        {/* Hero text card */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ type: "spring", stiffness: 250, damping: 20 }}
          className="relative bg-blush rounded-xl2 p-8 md:p-10 flex flex-col justify-center min-h-[320px] overflow-hidden"
        >
          <NodeOrbit className="absolute top-6 right-6 w-20 h-20 opacity-80" />

          <h1 className="font-display text-4xl md:text-5xl font-bold leading-[1.1] relative z-10">
            Applied AI Developer{" "}
            <span className="italic font-normal">building</span> systems that{" "}
            <span className="italic font-normal">reason</span> and ship.
          </h1>
        </motion.div>

        {/* Profile Image Card */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ type: "spring", stiffness: 250, damping: 20 }}
          className="relative rounded-xl2 overflow-hidden min-h-[320px] bg-ink group"
        >
          <img
            src="/src/pages/profile.png"
            alt="Aditya Kumar Singh"
            className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        </motion.div>

        {/* Projects sidebar list */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ type: "spring", stiffness: 250, damping: 20 }}
          className="bg-blush rounded-xl2 p-7 row-span-2 flex flex-col"
        >
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-display text-lg font-semibold">
              Projects
            </h2>

            <Link
              to="/projects"
              className="text-sm text-ink-soft hover:text-ink transition-colors"
            >
              View all ↗
            </Link>
          </div>

          <div className="flex-1">
            {projects.map((p) => (
              <ProjectListItem key={p.id} project={p} />
            ))}
          </div>
        </motion.div>

        {/* Bio card */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ type: "spring", stiffness: 250, damping: 20 }}
          className="bg-blush-light rounded-xl2 p-8 flex flex-col justify-center gap-4 min-h-[220px]"
        >
          <p className="text-ink-soft leading-relaxed text-[15px]">
            {profile?.bio ||
              "A curious mind, a builder at heart, and someone who loves turning ideas into reality. Exploring tech, creating things, and figuring it out along the way."}
          </p>

          <div className="flex flex-wrap gap-2">
            {(profile?.skills || []).slice(0, 5).map((s) => (
              <span
                key={s}
                className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-salmon/40"
              >
                {s}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Contact CTA card */}
        <Link to="/contact">
          <motion.div
            whileHover={{ y: -4, backgroundColor: "#ED8C7E" }}
            transition={{ type: "spring", stiffness: 250, damping: 20 }}
            className="bg-salmon rounded-xl2 p-8 flex flex-col justify-between min-h-[220px] cursor-pointer"
          >
            <div className="flex items-start justify-between">
              <p className="text-sm text-ink/80 max-w-[12rem]">
                Have a project in mind, or just want to talk AI?
              </p>

              <motion.span
                whileHover={{ rotate: 45 }}
                className="text-xl"
              >
                ↗
              </motion.span>
            </div>

            <h2 className="font-display text-3xl md:text-4xl font-bold">
              Contact me
            </h2>
          </motion.div>
        </Link>

      </div>

      {/* Experience timeline — fills the empty space below the grid */}
      <div className="mt-5">
        <ExperienceTimeline items={profile?.experience || []} />
      </div>
    </div>
  );
}
