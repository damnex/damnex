type SectionLabelProps = {
  number: string;
  label: string;
  light?: boolean;
};

export function SectionLabel({ number, label, light = false }: SectionLabelProps) {
  return (
    <p className={`section-label${light ? " section-label--light" : ""}`}>
      <span>{number} —</span> {label}
    </p>
  );
}
