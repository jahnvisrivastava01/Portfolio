import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiCheck, FiCopy } from "react-icons/fi";
import { profile } from "../data";
import { Section } from "./ui";

const field =
  "w-full rounded-lg border border-line bg-bg px-4 py-3 text-base text-ink placeholder:text-faint outline-none transition-colors focus:border-accent";

export default function Contact() {
  const form = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const sendEmail = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      setStatus("success");
      form.current.reset();
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <Section id="contact" title="Contact" className="border-t border-line" blurb="I'm open to full-time full-stack and software development roles. Send a message or write to me directly.">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div data-reveal className="reveal lg:col-span-6">
          <a
            href={`mailto:${profile.email}`}
            className="link-u break-all text-[clamp(1.25rem,3vw,1.9rem)] font-semibold leading-tight tracking-tight"
          >
            {profile.email}
          </a>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
            >
              {copied ? <FiCheck /> : <FiCopy />} {copied ? "Copied" : "Copy email"}
            </button>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
            >
              <FaLinkedin /> LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
            >
              <FaGithub /> GitHub
            </a>
          </div>
        </div>

        <form
          ref={form}
          onSubmit={sendEmail}
          data-reveal
          className="reveal space-y-4 rounded-xl border border-line bg-surface p-6 sm:p-8 lg:col-span-6"
          style={{ "--d": "100ms" }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-sm text-muted">Name</span>
              <input type="text" name="user_name" required autoComplete="name" className={field} placeholder="Your name" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm text-muted">Email</span>
              <input type="email" name="user_email" required autoComplete="email" className={field} placeholder="you@company.com" />
            </label>
          </div>
          <label className="block">
            <span className="mb-1.5 block text-sm text-muted">Message</span>
            <textarea name="message" rows="5" required className={`${field} resize-none`} placeholder="What would you like to discuss?" />
          </label>

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full rounded-lg bg-accent py-3 text-sm font-semibold text-on-accent transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Send message"}
          </button>

          <p aria-live="polite" className="min-h-5 text-sm">
            {status === "success" && <span className="text-accent">Message sent. I'll reply soon.</span>}
            {status === "error" && (
              <span className="text-secondary">
                Couldn't send the message. Email me at{" "}
                <a href={`mailto:${profile.email}`} className="underline">
                  {profile.email}
                </a>
                .
              </span>
            )}
          </p>
        </form>
      </div>
    </Section>
  );
}
