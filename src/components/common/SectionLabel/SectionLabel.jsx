import './SectionLabel.css';

export function SectionLabel({ index, label, center = false, reveal = true, className = '' }) {
  const classes = [
    'tanvox-common-section-label-section-label',
    reveal ? 'tanvox-common-section-label-reveal' : '',
    center ? 'tanvox-common-section-label-center' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes}>
      {index && <span>({index})</span>} {label}
    </div>
  );
}
