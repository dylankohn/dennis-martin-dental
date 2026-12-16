import PageHero from "../../components/PageHero";
import Special from "../../components/Special";

export const metadata = { title: "Office Visits" };

export default function OfficeVisitPage() {
  return (
    <>
      <PageHero title="Office Visits" />
      <div className="page-body">
        <div className="wrap">
          <Special />
          <div className="prose visit-copy">
          <p>
            Our practice is committed to providing you and your family with
            safe, gentle, high-quality dental care. We understand that you, or
            your child, may feel anxious about visiting the dentist. We are
            sensitive to your needs, and it is our goal to make you feel
            comfortable visiting our practice while providing the best care
            possible.
          </p>
          <h2 className="kicker">
            YOUR FIRST VISIT IS ALL ABOUT YOU – YOUR COMFORT, YOUR HAPPINESS,
            AND YOUR HEALTH.
          </h2>
          <p>
            During your first visit, we will review your dental and medical
            history forms, and take X-rays of your teeth and mouth. Then, the
            doctor will discuss your X-rays, and help you create your own
            individual treatment plan, and answer any questions that you may
            have. One of our hygienists will clean and polish your teeth if you
            don’t have gum disease.
          </p>
          <h2 className="kicker">
            BRING YOUR SMILE, BUT ALSO REMEMBER TO BRING THESE WITH YOU TO YOUR
            FIRST APPOINTMENT:
          </h2>
          <ul className="bring-list">
            <li>Mention you are a new for the special fee.</li>
            <li>Your insurance card</li>
          </ul>
          <h2 className="kicker">
            REGULAR CHECKUPS ARE AN IMPORTANT PART OF MAINTAINING A HEALTHY
            SMILE!
          </h2>
          <p>
            The American Dental Association recommends visiting your dentist
            every six months for regular checkups and routine teeth cleanings
            to keep your teeth and gums healthy.
          </p>
          <p>
            We understand that you have a busy schedule, so when you’re
            preparing to visit the dentist, please remember that your
            appointments can last between 45 and 60 minutes.
          </p>
          </div>
        </div>
      </div>
    </>
  );
}
