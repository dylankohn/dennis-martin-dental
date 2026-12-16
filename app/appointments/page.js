import PageHero from "../../components/PageHero";
import Phone from "../../components/Phone";

export const metadata = { title: "Appointments" };

const benefits = [
  "Prevent tooth decay, gum disease, and bad breath",
  "Save money by avoiding costly and extensive dental procedures",
  "Keep your teeth white by reducing staining from food and drinks",
  "Shorten the time spent in your dentist’s office",
  "Have a smile that will last a lifetime",
];

export default function AppointmentsPage() {
  return (
    <>
      <PageHero title="How to make an appointment" />
      <div className="page-body">
        <div className="wrap">
          <div className="phone-block">
            <p className="phone-line">
              <Phone number="402-488-7020" /> Lincoln MWF
            </p>
            <p className="phone-line">
              <Phone number="402-786-2221" /> Waverly T TH
            </p>
          </div>
          <div className="prose">
            <p>
              The first step toward achieving a beautiful, healthy smile is to
              schedule an appointment.
            </p>
            <p>
              If you need to cancel or reschedule an existing appointment, or
              if you require immediate attention, please contact our practice
              as soon as possible. Preferably 24-48 hours notice is appreciated.
            </p>
          </div>

          <div className="two-col">
            <section className="prose">
              <h2 className="checkups-title">
                <span>Regular</span>
                <span>Check-ups</span>
              </h2>
              <p>
                The health of your teeth and mouth is very important to the
                well-being of your entire body, and while routine brushing and
                flossing at home is necessary to keep your smile looking its
                best, visiting your dentist for a comprehensive exam and
                cleaning is essential. The American Dental Association
                recommends that you visit your dentist every six months to
                ensure your teeth stay healthy and your smile stays beautiful.
              </p>
              <p>By routinely seeing your dentist for exams and cleanings, you can:</p>
              <ul className="benefit-list">
                {benefits.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="prose">
              <h2>The Exam</h2>
              <p>
                During your exam, the dentist will thoroughly examine your
                teeth and gums for signs of tooth decay, gum disease, and other
                health problems. The dentist may also want to take X-rays to
                see what is happening beneath the surface of your teeth and
                gums. These X-rays are will help the dentist discover dental
                issues not visible to the naked eye.
              </p>
              <h2>Professional Cleanings</h2>
              <p>
                Your dental hygienist will begin your cleaning by exploring the
                surface of your teeth to determine if you have any cavities and
                to examine the quality of existing fillings. The dental
                hygienist will then perform a periodontal exam to make sure
                your gums adhere tightly to your teeth, and no periodontal
                disease or bone loss may be occurring.
              </p>
              <p>
                Next, your hygienist will carefully clean your teeth with a
                variety of tools to remove any hard mineral buildup (tartar)
                from your teeth. Cleanings usually aren’t painful, but if you
                have any anxiety about your dental exam, be sure to let your
                hygienist know. If your dentist or hygienist finds tooth decay
                or gum disease, they will talk to you about changing your
                brushing or flossing habits. In severe cases, they may
                recommend antibiotics or other dental treatments. If your teeth
                and gums appear to be healthy, your dentist will probably
                recommend that you continue your brushing and flossing routine
                as usual.
              </p>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
