import PageHero from "../../components/PageHero";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHero title="About" />
      <div className="page-body">
        <div className="wrap prose">
          <h2>Our Dedication to Our Patients:</h2>
          <p>
            Each of us thrives on the longstanding, professional relationships
            we build with those in our care. We enjoy getting to know our
            patients, personally, and developing a trusting connection based on
            honest communication and ethical treatment. We welcome the
            opportunity to create a similar relationship with you
          </p>

          <h2>Insurance policy</h2>
          <h3>Making Dental Care Affordable:</h3>
          <p>
            We are in-network with most dental insurance providers and offer an
            in-office insurance plan for people without regular coverage. Our
            financial coordinators strive to ensure you are able to maximize
            your benefits and understand your financial obligation.
            Additionally, as a private practice, we have the freedom to design
            custom payment arrangements: you will receive the care you need
            without straining your budget.
          </p>

          <h2>Why choose us?</h2>
          <p>
            Our office runs on a friendly policy of making the most of your
            time and our time. We try to stay on schedule not making our
            patients wait. As you get to know us you become family to us. That
            is why we love coming to work and see our patients. When we work
            together good results are achieved. We are always looking to
            improve things for the better while still working at a calm relaxed
            pace.
          </p>
        </div>
      </div>
    </>
  );
}
