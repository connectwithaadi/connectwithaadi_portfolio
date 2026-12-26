import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { api } from "../api";

const initialForm = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState("");

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      await api.sendContact(form);
      setStatus("success");
      setForm(initialForm);
    } catch (err) {
      setStatus("error");
      setError(err.message || "Something went wrong. Try again.");
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-10 pb-16 mt-5">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_1.3fr] gap-5">
        {/* Left info card */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ type: "spring", stiffness: 250, damping: 20 }}
          className="bg-salmon rounded-xl2 p-8 md:p-10 flex flex-col justify-between min-h-[380px]"
        >
          <div>
            <p className="font-mono text-xs text-ink/70 mb-2">// get in touch</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight">
              Let's build something.
            </h1>
          </div>
          <div className="mt-8">
            <p className="text-sm text-ink/80 mb-1">Email</p>
            <a
              href="mailto:aaditya2357@gmail.com"
              className="font-display text-xl md:text-2xl font-semibold hover:underline"
            >
              aaditya2357@gmail.com
            </a>
          </div>
        </motion.div>

        {/* Form card */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ type: "spring", stiffness: 250, damping: 20 }}
          className="bg-blush-light rounded-xl2 p-8 md:p-10"
        >
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center text-center py-16"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 14, delay: 0.1 }}
                  className="text-4xl mb-4"
                >
                  ✓
                </motion.span>
                <h2 className="font-display text-2xl font-semibold mb-2">Message sent</h2>
                <p className="text-ink-soft text-sm">
                  Thanks for reaching out — I'll get back to you soon.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-6 text-sm underline text-ink-soft hover:text-ink"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={onSubmit}
                className="flex flex-col gap-5"
              >
                <Field label="Name" name="name" value={form.name} onChange={onChange} />
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={onChange}
                />
                <Field
                  label="Message"
                  name="message"
                  as="textarea"
                  rows={5}
                  value={form.message}
                  onChange={onChange}
                />

                {status === "error" && (
                  <p className="text-sm text-red-600">{error}</p>
                )}

                <motion.button
                  type="submit"
                  disabled={status === "loading"}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="self-start bg-ink text-cream px-6 py-3 rounded-full text-sm font-medium mt-2 disabled:opacity-60"
                >
                  {status === "loading" ? "Sending..." : "Send message"}
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}

function Field({ label, name, type = "text", as = "input", value, onChange, rows }) {
  const Tag = as;
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-mono text-ink-soft">{label}</span>
      <Tag
        name={name}
        type={as === "input" ? type : undefined}
        rows={rows}
        value={value}
        onChange={onChange}
        required
        className="bg-cream rounded-xl px-4 py-3 text-sm outline-none border border-transparent focus:border-ink/20 transition-colors resize-none"
      />
    </label>
  );
}
