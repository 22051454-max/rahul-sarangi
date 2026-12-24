"use client";

import { useState, type FormEvent } from "react";
import { contactTopics } from "@/lib/content";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  // TODO: not connected to an inbox yet. Send the FormData to an email
  // service or a route handler here, then update the message below.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.currentTarget.reset();
    setSent(true);
  };

  return (
    <form onSubmit={onSubmit}>
      <h3>Reach out to Rahul</h3>
      <label htmlFor="fname">Name</label>
      <input id="fname" name="name" autoComplete="name" required placeholder="Your name" />
      <label htmlFor="femail">Email</label>
      <input id="femail" name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
      <label htmlFor="ftopic">Topic</label>
      <select id="ftopic" name="topic">
        {contactTopics.map((topic) => (
          <option key={topic}>{topic}</option>
        ))}
      </select>
      <label htmlFor="fmsg">Message</label>
      <textarea id="fmsg" name="message" required placeholder="How can Rahul help?" />
      <button type="submit">Send message</button>
      <p className="sent" role="status" style={{ display: sent ? "block" : "none" }}>
        Thanks. This form isn&apos;t wired to an inbox yet, so please reach out on LinkedIn for now.
      </p>
    </form>
  );
}
