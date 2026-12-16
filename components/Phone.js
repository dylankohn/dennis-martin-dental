export default function Phone({ number, className }) {
  const digits = number.replace(/[^\d]/g, "");
  const href = digits.length === 10 ? `tel:+1${digits}` : `tel:+${digits}`;
  return (
    <a className={className} href={href}>
      {number}
    </a>
  );
}
