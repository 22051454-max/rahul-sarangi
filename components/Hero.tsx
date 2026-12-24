import HeroBackdrop from "./HeroBackdrop";
import VideoCard from "./VideoCard";

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="grain" />
      <HeroBackdrop />
      <div className="side">
        First Indian nominated for an Emmy in the Unscripted category. Nearly two decades across digital and linear
        content, production and LIVE sports, now bringing that home to Jharkhand.
      </div>
      <div className="front wrap">
        <div className="row">
          <div>
            <div className="yr">Media leader · Investor · Public servant</div>
            <h1>
              <span className="ln">
                <span>Rahul</span>
              </span>{" "}
              <span className="ln">
                <span>Sarangi</span>
              </span>
            </h1>
          </div>
          <div>
            <VideoCard />
          </div>
        </div>
      </div>
    </header>
  );
}
