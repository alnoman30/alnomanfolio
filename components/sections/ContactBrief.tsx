"use client";

import { useRef, type MouseEvent } from "react";
import { GlassActionButton } from "@/components/liquid-glass/glass-action-button";

/** Web3Forms access key: public by design, it can only send email to alnomaan30@gmail.com. */
const WEB3FORMS_KEY = "ff36100f-3599-4b16-996c-17ce6296a804";

/** The sweep's ring in the site's palette: blush, cream, aqua, periwinkle. */
const SWEEP_COLORS = ["#ffadad", "#fdffb6", "#9bf6ff", "#bdb2ff"] as const;

type Web3FormsReply = { success?: boolean; message?: string };

/**
 * Contact card form. The button is Liquid Glass UI's GlassActionButton:
 * the arrow droplet melts into the button while the brief is sent, then a ring
 * of colour sweeps out from the button across the page ("Brief sent ✓").
 */
export default function ContactBrief() {
  const form = useRef<HTMLFormElement>(null);

  // Stop the press before the button starts its animation when a field is missing.
  const checkFirst = (e: MouseEvent<HTMLDivElement>) => {
    const f = form.current;
    if (!f || f.checkValidity()) return;
    e.preventDefault();
    e.stopPropagation();
    f.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("[required]").forEach((field) => {
      field.setAttribute("aria-invalid", String(!field.checkValidity()));
    });
    f.reportValidity();
  };

  const send = async () => {
    const f = form.current;
    if (!f) throw new Error("Form not found");
    const data = new FormData(f);
    if (data.get("botcheck")) return; // honeypot ticked: quietly do nothing
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: `New project brief from ${name}`,
        from_name: "alnoman.vercel.app",
        replyto: email,
        name,
        email,
        message: String(data.get("message") ?? "").trim(),
      }),
    });
    const reply = (await res.json().catch(() => ({}))) as Web3FormsReply;
    if (!res.ok || !reply.success) throw new Error(reply.message || "Send failed");
    f.dataset.state = "sent";
    // Brief delivered: empty every field so the form is ready for a new message.
    f.reset();
    f.querySelectorAll("[aria-invalid]").forEach((field) => field.removeAttribute("aria-invalid"));
  };

  return (
    <form
      ref={form}
      className="brief"
      noValidate
      onSubmit={(e) => e.preventDefault()}
      onInput={(e) => (e.target as HTMLElement).removeAttribute("aria-invalid")}
    >
      <div className="brief__row">
        <label className="brief__field">
          <span className="visually-hidden">Your name</span>
          <input type="text" name="name" autoComplete="name" placeholder="Your name" required />
        </label>
        <label className="brief__field">
          <span className="visually-hidden">Your email</span>
          <input type="email" name="email" autoComplete="email" placeholder="Your email" required />
        </label>
      </div>
      <label className="brief__field">
        <span className="visually-hidden">Your brief</span>
        <textarea
          name="message"
          rows={3}
          data-lenis-prevent
          placeholder="What are you building? Goals, audience, links you like…"
          required
        />
      </label>
      <input className="brief__hp" type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="brief__foot">
        <div onClickCapture={checkFirst}>
          <GlassActionButton
            size="lg"
            material="tinted"
            className="bg-[#bdb2ff] text-[#171717]"
            pendingLabel="Sending"
            successLabel="Brief sent"
            errorLabel="Try again"
            onAction={send}
            sweep={{ from: "center", colors: SWEEP_COLORS }}
          >
            Email me your brief
          </GlassActionButton>
        </div>
      </div>
    </form>
  );
}
