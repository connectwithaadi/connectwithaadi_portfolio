import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function ExperienceTimeline({ items = [] }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.3"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  if (!items.length) return null;

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ type: "spring", stiffness: 250, damping: 20 }}
      className="bg-blush-light rounded-xl2 p-8 md:p-10"
    >
      <div className="flex items-center justify-between mb-10">
        <div>
          <p className="font-mono text-xs text-ink-soft mb-2">// experience</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Where I've worked
          </h2>
        </div>
      </div>

      <div ref={containerRef} className="relative pl-9 md:pl-12">
        {/* Track line */}
        <div className="absolute left-[7px] md:left-[9px] top-1 bottom-1 w-[2px] bg-ink/10 rounded-full" />
        {/* Animated fill line, tied to scroll position of this section */}
        <motion.div
          style={{ height: lineHeight }}
          className="absolute left-[7px] md:left-[9px] top-1 w-[2px] bg-ink rounded-full origin-top"
        />

        <div className="flex flex-col gap-10 md:gap-12">
          {items.map((item, i) => (
            <motion.div
              key={`${item.role}-${i}`}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
              className="relative"
            >
              {/* Dot */}
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ type: "spring", stiffness: 300, damping: 15, delay: i * 0.08 + 0.1 }}
                className={`absolute -left-9 md:-left-12 top-1 w-4 h-4 rounded-full border-2 ${
                  item.current
                    ? "bg-salmon-dark border-salmon-dark"
                    : "bg-blush-light border-ink/40"
                }`}
              />
              {item.current && (
                <motion.span
                  className="absolute -left-9 md:-left-12 top-1 w-4 h-4 rounded-full bg-salmon-dark"
                  animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                />
              )}

              <motion.div
                whileHover={{ x: 4 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="flex flex-col gap-1.5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-display text-lg md:text-xl font-semibold">
                    {item.role}
                  </h3>
                  <span className="font-mono text-xs text-ink-soft whitespace-nowrap">
                    {item.duration}
                  </span>
                </div>
                <p className="text-sm text-ink-soft/90">{item.org}</p>
                <p className="text-sm text-ink-soft leading-relaxed mt-1 max-w-2xl">
                  {item.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
