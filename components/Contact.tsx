import { LINKEDIN_URL, YOUTUBE_URL } from "@/lib/content";
import ContactForm from "./ContactForm";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="grid">
          <ContactForm />
          <Reveal>
            <div className="tag" style={{ color: "#ffe1d2" }}>
              Contact
            </div>
            <h2>Let&apos;s build change together.</h2>
            <p style={{ marginTop: 22 }}>
              For public matters in East Singhbhum, media and content consulting, speaking, or investment conversations,
              get in touch.
            </p>
            <div className="socials">
              <a href={LINKEDIN_URL} target="_blank" rel="noopener">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.79-1.7-2.79-1.7 0-1.96 1.33-1.96 2.7V21h-4z" />
                </svg>
                LinkedIn ↗
              </a>
              <a href={YOUTUBE_URL} target="_blank" rel="noopener">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.75 15.02V8.98L15.5 12z" />
                </svg>
                Featured on YouTube ↗
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
