export default function ThinArrow({ className = 'w-12 h-3' }) {
  return (
    <svg
      viewBox="0 0 56 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <line x1="0" y1="7" x2="53" y2="7" stroke="currentColor" strokeWidth="1.2" />
      <polyline
        points="47,1.5 53.5,7 47,12.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
