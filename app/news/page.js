import PageHero from "../../components/PageHero";

export const metadata = { title: "Dental News" };

export default function NewsPage() {
  return (
    <>
      <PageHero title="Dental News" image="/images/hero.jpg" />
      <div className="page-body">
        <div className="wrap prose">
          <h2>Focus on Dental Hygiene</h2>
          <p>
            Good oral health helps you enjoy life. It lets you: speak clearly;
            taste, chew, and swallow delicious and nutritious foods; and show
            your feelings through facial expressions such as smiling.
          </p>
          <p>
            If you protect your oral health with good oral hygiene practices
            brushing and flossing), the odds are in your favor you can keep
            your teeth for a lifetime.
          </p>

          <h2>Choose the right tooth brush</h2>
          <p>
            A toothbrush is an oral hygiene tool used to clean the teeth, gums,
            and tongue. It consists of a head of tightly clustered bristles,
            atop of which toothpaste can be applied, mounted on a handle which
            facilitates the cleaning of hard-to-reach areas of the mouth. They
            should be used in conjunction with something to clean between the
            teeth where the bristles of the toothbrush cannot reach - for
            example floss, tape or interdental brushes.
          </p>

          <h2>Cosmetic Treatments</h2>
          <h3>Crowns</h3>
          <p>
            Crowns are used to protect, cover and restore the shape of your
            teeth when fillings don’t solve the problem. Dental crowns can be
            made out of metals, porcelain, resin and ceramics
          </p>
          <h3>Bridges</h3>
          <p>
            Traditional Bridges. They consist of a crown built on either side of
            a missing tooth and includes a pontic to fill the gap.
          </p>
        </div>
      </div>
    </>
  );
}
