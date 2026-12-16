import PageHero from "../../components/PageHero";
import { assetPath } from "../../lib/assetPath";

export const metadata = { title: "Implants" };

export default function ImplantsPage() {
  return (
    <>
      <PageHero title="Implants" />
      <div className="page-body">
        <div className="wrap">
          <p className="intro">
            People are living longer than ever, and while regular brushing,
            flossing, and checkups allow many of us to maintain our natural
            smiles for a lifetime, sometimes our teeth can’t keep up. If you’ve
            lost a tooth ( or a few) due to injury or disease, dental implants
            can rejuvenate both your smile and your oral health
          </p>
          <div className="implant-layout">
            <section className="prose">
              <h2>What are dental Implants?</h2>
              <p>
                A dental implant is actually a replacement for the root or roots
                of a tooth. Like tooth roots, dental implants are secured in the
                jawbone and are not visible once surgically placed. They are
                used to secure crowns (the parts of teeth seen in the mouth),
                bridgework or dentures by a variety of means. They are made of
                titanium, which is lightweight, strong and biocompatible, which
                means that it is not rejected by the body.
              </p>
            </section>
            <div>
              <figure className="implant-fig">
                <img
                  src={assetPath("/images/implant.jpg")}
                  width="372"
                  height="402"
                  alt="Model of a dental implant supporting crowns"
                />
              </figure>
              <div className="prose">
                <p>
                  They are made of titanium, which is lightweight, strong and
                  biocompatible, which means that it is not rejected by the
                  body. Titanium and titanium alloys are the most widely used
                  metals in both dental and other bone implants, such as
                  orthopedic joint replacements. Dental implants have the
                  highest success rate of any implanted surgical device.
                  Titanium’s special property of fusing to bone, called
                  osseointegration (“osseo” – bone; “integration” – fusion or
                  joining with), is the biological basis of dental implant
                  success. That’s because when teeth are lost, the bone that
                  supported those teeth is lost too. Placing dental implants
                  stabilizes bone, preventing its loss. Along with replacing
                  lost teeth, implants help maintain the jawbone’s shape and
                  density. This means they also support the facial skeleton
                  and, indirectly, the soft tissue structures — gum tissues,
                  cheeks and lips. Dental implants help you eat, chew, smile,
                  talk and look completely natural. This functionality imparts
                  social, psychological and physical well-being.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
