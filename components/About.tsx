import Image from "next/image";
import panel from "@/public/assets/rahul-panel.jpg";
import portrait from "@/public/assets/rahul_portrait.jpg";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section className="about" id="about">
      <div className="wrap">
        <div className="grid">
          <Reveal>
            <div className="tag">About</div>
            <h2>
              Two decades of stories. <span>Now, public life.</span>
            </h2>
            <p className="lead" style={{ marginTop: 28 }}>
              Rahul Sarangi has spent nearly 20 years building content and businesses across Digital and Linear media,
              from short and long formats to scripted, unscripted and LIVE sports.
            </p>
            <p>
              He has led new content at Disney+ Hotstar, MX Player and The Viral Fever, founded Greymatter
              Entertainment, and created large format IPs licensed in more than 10 countries. Along the way he picked up
              a comprehensive understanding of the media business across geographies.
            </p>
            <p>
              He is also an active angel investor and an LP in a venture capital fund. Today his focus is politics and
              social entrepreneurship, rooted in his home region of East Singhbhum, Jharkhand.
            </p>
          </Reveal>
          <Reveal as="figure">
            <Image src={portrait} alt="Rahul Sarangi, studio portrait" sizes="(max-width: 860px) 100vw, 640px" />
            <Image
              className="inset"
              src={panel}
              alt="Rahul Sarangi speaking on a panel"
              sizes="(max-width: 860px) 42vw, 240px"
            />
            <figcaption>Rahul Sarangi</figcaption>
          </Reveal>
        </div>
        <Reveal className="stats">
          <div>
            <b>
              20<em>+</em>
            </b>
            <span>Years in media &amp; entertainment</span>
          </div>
          <div>
            <b>
              10<em>+</em>
            </b>
            <span>Countries licensing his formats</span>
          </div>
          <div>
            <b>
              4<em>x</em>
            </b>
            <span>Revenue growth across new verticals at TVF</span>
          </div>
          <div>
            <b>7</b>
            <span>Major industry awards &amp; honours</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
