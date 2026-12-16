import PageHero from "../../components/PageHero";
import { assetPath } from "../../lib/assetPath";

export const metadata = { title: "About Dr Dennis Martin" };

export default function DoctorPage() {
  return (
    <>
      <PageHero title="About Dr Dennis Martin" image="/images/hero.jpg" />
      <div className="page-body">
        <div className="wrap">
          <div className="doctor-layout">
            <img
              className="portrait"
              src={assetPath("/images/doctor.jpg")}
              width="280"
              height="378"
              alt="Dr. Dennis Martin"
            />
            <div className="prose">
              <p>
                Dr Martin grew up in Rose Creek Minn, Mitchell, Ia and Joplin,
                Mo. He attended both undergraduate and dental school at the
                University of Nebraska-Lincoln.
              </p>
              <p>
                After completing dental school Dr Martin trained with dentists
                from The POS group. During this time he has extensive training
                in Orthodontics and orthopedic appliances. After completing
                dental school he purchased a practice from James Dixon in
                Clinton, Iowa and practice there until 2003.
              </p>
              <p>
                Dr Martin is a member of the American Dental Association,
                Nebraska Dental Association and Lincoln Dental Association, and
                Academy of Sports Dentistry. He is a fellow of the Academy of
                General Dentistry and now is an AGD Master. Continuing education
                keeps his passion for dentistry alive, and enhances his skills
                to benefit his patients. He is in the 2020 Who’s Who in America.
              </p>
              <p>
                In 2011 Dr Martin started running in the process of getting
                fit. In 2015 he finished the full Lincoln Marathon and has
                finished 21 half marathons as of 2018. Also now that he
                challenged himself with fitness he also is learning to dance.
                So far doing West Coast Swing, Argentine tango, Salsa, country
                2-step, and Waltz. He also is a regular volleyball player and
                bicycle rider. In 2014 you may have seen Dr. Martin’s halloween
                display on Channel 8 News. He has made an impressive collection
                of homemade woodworking items and holiday displays built by Dr.
                Martin. Dr Martin owns a King Charles Spaniel dog named Kinzie.
              </p>
            </div>
          </div>
          <img
            className="life-strip"
            src={assetPath("/images/life.jpg")}
            width="1372"
            height="218"
            alt="Kinzie, a holiday display, and Dr. Martin at running events"
          />
        </div>
      </div>
    </>
  );
}
