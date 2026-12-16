import Link from "next/link";
import Phone from "../components/Phone";

export const metadata = { title: "Page not found" };

const pages = [
  ["/", "Home"],
  ["/about", "About"],
  ["/treatments", "Dental Treatments"],
  ["/appointments", "Appointments"],
  ["/news", "Dental News"],
  ["/implants", "Implants"],
  ["/doctor", "About the Doctor"],
  ["/contact", "Contact"],
  ["/office-visit", "Office Visit"],
];

export default function NotFound() {
  return (
    <div className="page-body">
      <div className="wrap missing">
        <h1>This page isn’t on the site.</h1>
        <p>
          Call <Phone number="402-488-7020" /> or choose a page below.
        </p>
        <nav className="missing-links" aria-label="Site pages">
          {pages.map(([href, label]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
