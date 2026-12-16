import Link from "next/link";
import Special from "../components/Special";
import { assetPath } from "../lib/assetPath";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>Dennis Martin Dental</h1>
          <p className="tagline">
            We go the extra
            <br />
            Smile!
          </p>
          <p className="lede">
            One of the best practices for combining quality techniques and new
            technology in dentistry at affordable fees.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-solid" href="/appointments">
              Book an Appointment
            </Link>
            <Link className="btn btn-outline" href="/contact">
              Find Our Offices
            </Link>
          </div>
        </div>
      </section>

      <section className="mission" aria-labelledby="mission-title">
        <div className="wrap mission-grid">
          <h2 id="mission-title">Our Mission</h2>
          <div className="mission-copy">
            <p>
              Dr Dennis Martin and staff have served the Lincoln area since 2001
              and Waverly since 2003 with a simple mission in mind: To provide
              the highest quality of care while staying true to our practice
              ideals of integrity, honesty, and compassion when it comes to
              treatment planning and delivery.
            </p>
            <p>
              We understand that an aesthetically beautiful smile is often
              correlated with self esteem and self-confidence. To help maintain
              your perfect smile we are constantly challenging ourselves through
              a vigorous continuing education curriculum. Ultimately we will
              achieve these goals in a relaxing and comfortable environment
              while keeping your best interests paramount.
            </p>
          </div>
        </div>
      </section>

      <section className="welcome" aria-labelledby="staff-caption">
        <div className="wrap welcome-grid">
          <figure className="staff-figure">
            <img
              src={assetPath("/images/staff.jpg")}
              width="822"
              height="320"
              alt="Dental Office Staff"
            />
            <figcaption id="staff-caption">Dental Office Staff</figcaption>
          </figure>
          <div className="welcome-copy">
            <p className="welcome-lead">
              Dr Dennis Martin has a family oriented practice that that places
              your well-being above all else. We provide each patient with the
              highest level of care in a relaxed and inviting atmosphere.
            </p>
            <Special />
          </div>
        </div>
      </section>
    </>
  );
}
