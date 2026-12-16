import PageHero from "../../components/PageHero";
import Phone from "../../components/Phone";
import { assetPath } from "../../lib/assetPath";

export const metadata = { title: "Contact" };

const email = "drmartin1986@gmail.com";

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact" />
      <div className="page-body">
        <div className="wrap">
          <div className="office-grid" id="offices">
            <article className="office-card">
              <img
                src={assetPath("/images/lincoln.jpg")}
                width="458"
                height="336"
                alt="Dennis Martin DDS office at 4700 Normal Blvd in Lincoln"
              />
              <div>
                <h2>Lincoln Office</h2>
                <address>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=4700+Normal+Blvd,+Lincoln,+NE+68506"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    4700 Normal Blvd
                    <span className="sr-only"> (opens map in a new tab)</span>
                  </a>
                  <br />
                  Lincoln, NE
                  <br />
                  68506
                </address>
                <p>
                  t: <Phone number="402-488-7020" />
                </p>
                <p>f: 402-488-2017</p>
                <p>
                  e: <a href={`mailto:${email}`}>{email}</a>
                </p>
                <p>
                  4700 Normal Blvd in central Lincoln. Located just north of
                  the Van Dorn Shopping Plaza. This location was started in
                  2001.
                </p>
              </div>
            </article>

            <article className="office-card">
              <img
                src={assetPath("/images/waverly.jpg")}
                width="470"
                height="346"
                alt="Waverly Dental office at 13810 Guildford in Waverly"
              />
              <div>
                <h2>Waverly Office</h2>
                <address>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=13810+Guildford,+Waverly,+NE+68462"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    13810 Guildford
                    <span className="sr-only"> (opens map in a new tab)</span>
                  </a>
                  <br />
                  Waverly
                  <br />
                  Nebraska
                  <br />
                  68462
                </address>
                <p>
                  t: <Phone number="402-786-2221" />
                </p>
                <p>f: 402-488-2017</p>
                <p>
                  e: <a href={`mailto:${email}`}>{email}</a>
                </p>
                <p>
                  Waverly Dental is located at 138th and Cornhusker Hwy.
                  Located on the main Hwy going into Waverly, NE, next to the
                  McDonald’s restaurant. Dr Martin Joined this office in 2003.
                </p>
              </div>
            </article>
          </div>

          <section className="hours-row" aria-labelledby="hours-title">
            <div className="prose">
              <h2 id="hours-title">Regular Appointments</h2>
              <p className="wide">
                <Phone number="402-488-7020" /> Lincoln
              </p>
              <p className="wide">Lincoln Mon 9-5 Wed 9-5 Fri 8-1pm</p>
              <p className="wide">
                <Phone number="402-786-2221" /> Waverly
              </p>
              <p className="wide">Waverly Tues 8-5 Thurs 1-7pm</p>
            </div>
            <img
              className="portrait"
              src={assetPath("/images/doctor.jpg")}
              width="280"
              height="378"
              alt="Dr. Dennis Martin"
            />
          </section>
        </div>
      </div>
    </>
  );
}
