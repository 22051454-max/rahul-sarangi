import { videoTopics } from "@/lib/content";
import Player from "./Player";
import Reveal from "./Reveal";

export default function Watch() {
  return (
    <section className="watch" id="watch">
      <div className="wrap">
        <div className="grid">
          <Reveal>
            <div className="tag">Watch</div>
            <h2>
              In <span>conversation.</span>
            </h2>
            <p style={{ marginTop: 24 }}>
              Rahul sits down to talk content, careers and what it takes to build for Indian audiences, drawing on his
              time as VP at Disney+ Hotstar and MX Player and Global Head at TVF.
            </p>
            <div className="chips">
              {videoTopics.map((topic) => (
                <span key={topic}>{topic}</span>
              ))}
            </div>
          </Reveal>
          <Player />
        </div>
      </div>
    </section>
  );
}
