"use client";

import { useState, type FormEvent } from "react";
import { IconCheck, IconSend } from "@tabler/icons-react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = String(fields.get("name") ?? "").trim();
    const email = String(fields.get("email") ?? "").trim();
    const message = String(fields.get("message") ?? "").trim();
    if (!name || !email || !message) { setStatus("error"); return; }
    setStatus("sending");
    try {
      const response = await fetch("https://quick-send-mail.vercel.app/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ to: "pvnanda99666@gmail.com", subject: "Portfolio Form", text: `Name: ${name}\nEmail: ${email}\nMessage:\n${message}` }),
      });
      if (!response.ok) throw new Error("Message was not accepted");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return <section className="dock3-message-card" aria-labelledby="dock3-message-heading">
    <h2 id="dock3-message-heading">Send a message.</h2>
    <p>Have an idea or an opportunity? I’d love to hear about it.</p>
    {status === "sent" ? <div className="dock3-message-success" role="status"><IconCheck size={28} aria-hidden="true"/><h3>Message sent!</h3><p>Thanks for reaching out. I’ll get back to you as soon as possible.</p><button type="button" onClick={() => setStatus("idle")}>Send another message<IconSend size={16} aria-hidden="true"/></button></div> : <form onSubmit={submit} aria-busy={status === "sending"}>
      <div className="dock3-message-fields">
        <div><label htmlFor="dock3-contact-name">Name</label><input id="dock3-contact-name" name="name" type="text" autoComplete="name" placeholder="Your name" maxLength={120} required disabled={status === "sending"}/></div>
        <div><label htmlFor="dock3-contact-email">Email</label><input id="dock3-contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} required disabled={status === "sending"}/></div>
      </div>
      <div><label htmlFor="dock3-contact-message">Message</label><textarea id="dock3-contact-message" name="message" rows={5} placeholder="Tell me a little about what you have in mind…" maxLength={5000} required disabled={status === "sending"}/></div>
      <div className="dock3-message-submit"><button type="submit" disabled={status === "sending"}><span>{status === "sending" ? "Sending…" : "Send message"}</span><IconSend size={17} aria-hidden="true"/></button><p role="status">{status === "sending" ? "Sending your message…" : ""}</p></div>
      {status === "error" && <p className="dock3-message-error" role="alert">Couldn’t send your message. Please check your details and try again, or <a href="mailto:vivekananda.99666@gmail.com">email me directly</a>.</p>}
    </form>}
  </section>;
}
