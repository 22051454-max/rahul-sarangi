import { family } from "@/lib/content";
import Reveal from "./Reveal";

export default function Roots() {
  return (
    <section className="roots" id="roots">
      <div className="wrap">
        <div className="grid">
          <Reveal>
            <div className="tag">Roots</div>
            <h2>
              A family of <span>public service.</span>
            </h2>
            <p style={{ marginTop: 26 }}>
              Rahul comes from a family deeply rooted in the public life of East Singhbhum, Jharkhand. He is the son of
              the late Dijen Kumar Sarangi, popularly known as Kunnu Sarangi, a prominent advocate in the region.
            </p>
            <p>
              Raised in Jamshedpur, he studied at Loyola School before earning a Bachelor&apos;s degree with honours in
              Economics from St. Xavier&apos;s College.
            </p>
            <div className="edu">
              <div>
                <b>St. Xavier&apos;s College</b>
                <span>Bachelor&apos;s, Economics (Honours) · 2001 to 2003</span>
              </div>
              <div>
                <b>Loyola School, Jamshedpur</b>
                <span>ISC</span>
              </div>
            </div>
          </Reveal>
          <Reveal className="fam">
            {family.map((member) => (
              <div key={member.name}>
                <small>{member.relation}</small>
                <b>
                  {member.name}
                  {member.note && <em>{member.note}</em>}
                </b>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
