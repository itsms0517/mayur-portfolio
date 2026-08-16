import React, { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Mail, Linkedin, Instagram } from "lucide-react";
import { PROFILE, PROJECT_TYPES } from "../data/portfolio";
import { Reveal, SectionLabel } from "./Reveal";
import { MagneticButton } from "./MagneticButton";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", project_type: PROJECT_TYPES[0], message: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const set = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s37@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email";
    if (!form.message.trim()) e.message = "Message is required";
    else if (form.message.trim().length < 10) e.message = "Message is too short";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await axios.post(`${API}/contact`, form);
      toast.success("Message sent — I'll get back to you soon.");
      setForm({ name: "", email: "", project_type: PROJECT_TYPES[0], message: "" });
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const field = "w-full bg-transparent border-b py-3 text-ink placeholder:text-muted focus:outline-none focus:border-accent transition-colors";

  return (
    <section id="contact" data-testid="contact" className="relative py-24 md:py-40 border-t" style={{ borderColor: "var(--border)" }}>
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <SectionLabel index="12 /">Contact</SectionLabel>

        <Reveal>
          <h2 className="font-display uppercase leading-[0.85] tracking-tighter text-ink" style={{ fontSize: "clamp(3rem,13vw,13rem)" }}>
            Let's Make<br /><span className="text-muted">Something</span><br /><span className="text-accent">Great.</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 mt-20">
          <div className="lg:col-span-5">
            <p className="text-base lg:text-lg text-muted leading-relaxed max-w-sm">
              Have a project, collaboration or opportunity? Let's talk.
            </p>
            <div className="flex flex-col gap-4 mt-10">
              <MagneticButton testId="contact-email" href={`mailto:${PROFILE.email}`} arrow>Email Me</MagneticButton>
              <div className="flex gap-4">
                <MagneticButton testId="contact-linkedin" variant="outline" href={PROFILE.socials.linkedin} arrow={false}>LinkedIn</MagneticButton>
                <MagneticButton testId="contact-instagram" variant="outline" href={PROFILE.socials.instagram} arrow={false}>Instagram</MagneticButton>
              </div>
            </div>
          </div>

          <form onSubmit={submit} className="lg:col-span-7 space-y-8" data-testid="contact-form" noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="text-[10px] tracking-[0.2em] uppercase text-muted">Name</label>
                <input data-testid="contact-name" className={field} style={{ borderColor: "var(--border)" }} value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Your name" />
                {errors.name && <p className="text-xs text-red-400 mt-2" data-testid="error-name">{errors.name}</p>}
              </div>
              <div>
                <label className="text-[10px] tracking-[0.2em] uppercase text-muted">Email</label>
                <input data-testid="contact-email-input" className={field} style={{ borderColor: "var(--border)" }} value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@email.com" />
                {errors.email && <p className="text-xs text-red-400 mt-2" data-testid="error-email">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label className="text-[10px] tracking-[0.2em] uppercase text-muted">Project Type</label>
              <select data-testid="contact-project-type" className={field} style={{ borderColor: "var(--border)" }} value={form.project_type} onChange={(e) => set("project_type", e.target.value)}>
                {PROJECT_TYPES.map((t) => (
                  <option key={t} value={t} style={{ background: "var(--bg)" }}>{t}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[10px] tracking-[0.2em] uppercase text-muted">Message</label>
              <textarea data-testid="contact-message" rows={4} className={field + " resize-none"} style={{ borderColor: "var(--border)" }} value={form.message} onChange={(e) => set("message", e.target.value)} placeholder="Tell me about your project..." />
              {errors.message && <p className="text-xs text-red-400 mt-2" data-testid="error-message">{errors.message}</p>}
            </div>

            <MagneticButton testId="contact-submit" onClick={submit}>{loading ? "Sending..." : "Send Message"}</MagneticButton>
          </form>
        </div>
      </div>
    </section>
  );
};
