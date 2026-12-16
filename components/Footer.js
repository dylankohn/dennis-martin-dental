import Link from "next/link";
import Phone from "./Phone";

const pages = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/treatments", label: "Dental Treatments" },
  { href: "/appointments", label: "Appointments" },
  { href: "/news", label: "Dental News" },
  { href: "/implants", label: "Implants" },
  { href: "/doctor", label: "About the Doctor" },
  { href: "/contact", label: "Contact" },
  { href: "/office-visit", label: "Office Visit" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-name">Dennis Martin Dental</p>
          <p className="footer-tag">We go the extra Smile!</p>
        </div>
        <div>
          <p className="footer-office">Dennis Martin DDS</p>
          <p>4700 Normal Blvd Lincoln</p>
          <p>
            Tel: <Phone number="402-488-7020" />
          </p>
        </div>
        <div>
          <p className="footer-office">Waverly Dental</p>
          <p>
            <Phone number="402-786-2221" />
          </p>
          <p>13810 Guildford Waverly</p>
        </div>
      </div>
      <nav className="wrap footer-nav" aria-label="All pages">
        {pages.map((page) => (
          <Link key={page.href} href={page.href}>
            {page.label}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
