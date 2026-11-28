"use client";

import type { FormEvent } from "react";

export default function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const projectType = String(formData.get("projectType") ?? "");
    const message = String(formData.get("message") ?? "");
    const body = `Name: ${name}\nEmail: ${email}\nProject type: ${projectType}\n\n${message}`;
    const subject = `Portfolio enquiry from ${name}`;
    window.location.href = `mailto:tofunmiowolabi65@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label htmlFor="contact-name">Name</label>
      <input id="contact-name" name="name" type="text" placeholder="Your name" autoComplete="name" required />

      <label htmlFor="contact-email">Email</label>
      <input id="contact-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required />

      <label htmlFor="contact-project-type">Project type</label>
      <select id="contact-project-type" name="projectType" defaultValue="" required>
        <option value="" disabled>Select a project type</option>
        <option>Web application</option>
        <option>Frontend development</option>
        <option>Backend development</option>
        <option>Full-stack development</option>
        <option>Other</option>
      </select>

      <label htmlFor="contact-message">Message</label>
      <textarea id="contact-message" name="message" placeholder="What are we building?" rows={5} required />

      <button type="submit">Send message <span aria-hidden="true">↗</span></button>
      <p className="form-note">Your email app will open with a draft for you to send.</p>
    </form>
  );
}
