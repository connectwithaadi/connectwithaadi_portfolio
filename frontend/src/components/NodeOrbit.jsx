import { motion } from "framer-motion";

// A small node-network motif — nods to the subject (AI / neural nets)
// instead of a generic decorative flourish. Rotates slowly and
// continuously; a single deliberate ambient motion, not scattered effects.
export default function NodeOrbit({ className = "" }) {
  const nodes = [
    { x: 60, y: 10 },
    { x: 105, y: 40 },
    { x: 100, y: 85 },
    { x: 55, y: 110 },
    { x: 15, y: 85 },
    { x: 10, y: 40 },
  ];
  const center = { x: 60, y: 60 };

  return (
    <motion.svg
      viewBox="0 0 120 120"
      className={className}
      animate={{ rotate: 360 }}
      transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
    >
      {nodes.map((n, i) => (
        <line
          key={`l-${i}`}
          x1={center.x}
          y1={center.y}
          x2={n.x}
          y2={n.y}
          stroke="#1C1512"
          strokeOpacity="0.18"
          strokeWidth="1"
        />
      ))}
      {nodes.map((n, i) => (
        <circle
          key={`n-${i}`}
          cx={n.x}
          cy={n.y}
          r="4"
          fill="#1C1512"
          fillOpacity="0.22"
        />
      ))}
      <circle cx={center.x} cy={center.y} r="5" fill="#ED8C7E" fillOpacity="0.9" />
    </motion.svg>
  );
}
