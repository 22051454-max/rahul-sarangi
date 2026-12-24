import { awards } from "@/lib/content";
import Reveal from "./Reveal";

export default function Awards() {
  return (
    <section className="awards" id="awards">
      <div className="wrap">
        <Reveal>
          <div className="tag">Honours &amp; awards</div>
          <h2>
            Recognised <span>worldwide.</span>
          </h2>
        </Reveal>
        <Reveal className="emmy">
          <div>
            <div className="tag" style={{ color: "#ffe1d2" }}>
              Nov 2019
            </div>
            <h3>Nominated for the Emmy Awards, Best Unscripted</h3>
          </div>
          <p>The first Indian ever to be nominated for an Emmy Award in the Unscripted category.</p>
          <div className="yr">2019</div>
        </Reveal>
        <Reveal className="alist">
          {awards.map((award) => (
            <div key={award.title}>
              <b>{award.title}</b>
              <span>{award.detail}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
