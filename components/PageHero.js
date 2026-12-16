import { assetPath } from "../lib/assetPath";

export default function PageHero({ title, image = "/images/bright.jpg" }) {
  const wash =
    "linear-gradient(100deg, rgba(255,255,255,0.94) 0%, rgba(255,255,255,0.82) 38%, rgba(255,255,255,0.45) 70%, rgba(255,255,255,0.28) 100%)";

  return (
    <header
      className="page-hero"
      style={{ backgroundImage: `${wash}, url(${assetPath(image)})` }}
    >
      <div className="wrap">
        <h1>{title}</h1>
      </div>
    </header>
  );
}
