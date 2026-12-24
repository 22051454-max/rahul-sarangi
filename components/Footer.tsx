import { LINKEDIN_URL, YOUTUBE_URL } from "@/lib/content";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="cols">
          <div style={{ maxWidth: 320 }}>
            <b>Rahul Sarangi</b>
            Emmy-nominated content creator, media leader, angel investor and politician from Jharkhand.
          </div>
          <div>
            <b>Navigate</b>
            <a href="#about">About</a>
            <a href="#experience">Career</a>
            <a href="#awards">Awards</a>
            <a href="#roots">Roots</a>
          </div>
          <div>
            <b>Follow</b>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener">
              LinkedIn ↗
            </a>
            <a href={YOUTUBE_URL} target="_blank" rel="noopener">
              YouTube ↗
            </a>
          </div>
        </div>
        <div className="giant">
          Sarangi<sup>®</sup>
        </div>
        <div className="credit">
          Made with <span className="heart" aria-hidden="true">♥</span> by{" "}
          <a href="https://opulencebyte.com" target="_blank" rel="noopener">
            Opulencebyte
          </a>
        </div>
      </div>
    </footer>
  );
}
