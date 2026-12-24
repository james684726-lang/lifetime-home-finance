type Props = { label: string; title: string; text: string };

/** Centered section heading: small label, title with the red and gold line, short intro. */
export default function SectionHead({ label, title, text }: Props) {
  return (
    <div className="sec-h">
      <p className="eyebrow">{label}</p>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}
