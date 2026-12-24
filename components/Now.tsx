import { roles } from "@/lib/content";
import Reveal from "./Reveal";

export default function Now() {
  return (
    <section className="now" id="now">
      <div className="wrap">
        <Reveal className="head">
          <div>
            <div className="tag">What he does now</div>
            <h2>
              Current <span>focus.</span>
            </h2>
          </div>
          <p>
            After leading content at some of India&apos;s biggest platforms, Rahul now splits his time between public
            service, growth consulting and backing founders.
          </p>
        </Reveal>
        <div className="roles">
          {roles.map((role, i) => (
            <Reveal key={role.title} className="role" style={{ transitionDelay: `${i * 0.08}s` }}>
              <small>{role.label}</small>
              <h3>{role.title}</h3>
              <p>{role.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
