import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { api } from "../api";
import NodeOrbit from "../components/NodeOrbit";
import ExperienceTimeline from "../components/ExperienceTimeline";

export default function About() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    api.getProfile().then(setProfile).catch(() => {});
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-10 pb-16 mt-5">
      <div className="grid grid-cols-1 md:grid-cols-[1.3fr_1fr] gap-5">
        {/* Main bio card */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ type: "spring", stiffness: 250, damping: 20 }}
          className="relative bg-blush rounded-xl2 p-8 md:p-10 overflow-hidden"
        >
          <NodeOrbit className="absolute top-6 right-6 w-16 h-16 opacity-70" />
          <p className="font-mono text-xs text-ink-soft mb-2">// about</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-5">
            Hi, I'm {profile?.name?.split(" ")[0] || "Aditya"}.
          </h1>
          <p className="text-ink-soft leading-relaxed text-[15px] max-w-xl">
            {profile?.bio ||
              "A curious mind, a builder at heart, and someone who loves turning ideas into reality. Exploring tech, creating things, and figuring it out along the way."}
          </p>
          <p className="text-ink-soft leading-relaxed text-[15px] max-w-xl mt-4">
            I work as an <span className="text-ink font-medium">{ "AI & Backend Developer Intern"}</span>,
            spending most of my time around RAG pipelines, LLM agents, and
            the backend services that keep them running reliably in
            production.
          </p>

          <motion.a
            href={api.resumeUrl()}
            download
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 mt-7 bg-ink text-cream px-5 py-3 rounded-full text-sm font-medium"
          >
            Download resume
            <span aria-hidden>↓</span>
          </motion.a>
        </motion.div>

        {/* Skills card */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ type: "spring", stiffness: 250, damping: 20 }}
          className="bg-ink rounded-xl2 p-8 text-cream flex flex-col"
        >
          <p className="font-mono text-xs text-salmon mb-4">// stack</p>
          <div className="flex flex-wrap gap-2">
            {(profile?.skills || []).map((s) => (
              <motion.span
                key={s}
                whileHover={{ scale: 1.06, backgroundColor: "#ED8C7E", color: "#1C1512" }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                className="font-mono text-xs px-3 py-1.5 rounded-full bg-cream/10 text-cream"
              >
                {s}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* How I work */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5">
        {[
          {
            title: "Ship, then improve",
            body: "I'd rather have a working version in front of real users than a perfect one still in my head.",
          },
          {
            title: "Grounded over clever",
            body: "If an LLM answer can be verified against a source, it should be — hallucinations aren't a feature.",
          },
          {
            title: "Learn in public",
            body: "Most of what I know came from building something slightly too ambitious and figuring it out.",
          },
        ].map((item) => (
          <motion.div
            key={item.title}
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="bg-blush-light rounded-xl2 p-7"
          >
            <h3 className="font-display text-lg font-semibold mb-2">{item.title}</h3>
            <p className="text-sm text-ink-soft leading-relaxed">{item.body}</p>
          </motion.div>
        ))}
      </div>

      {/* Experience timeline — fills the empty space below */}
      <div className="mt-5">
        <ExperienceTimeline items={profile?.experience || []} />
      </div>
    </div>
  );
}
