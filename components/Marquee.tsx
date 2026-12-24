import { brands } from "@/lib/content";

export default function Marquee() {
  // Listed twice so the CSS animation loops seamlessly
  return (
    <div className="marq" aria-hidden="true">
      <div>
        {[...brands, ...brands].map((brand, i) => (
          <span key={i}>{brand}</span>
        ))}
      </div>
    </div>
  );
}
