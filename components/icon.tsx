// Drawn for this site. Apple's own symbols are only allowed inside apps for Apple devices.
const shapes = {
  back: <path d="M14.5 5.5 8 12l6.5 6.5" />,
  up: <path d="M12 19V5.5M5.75 11.5 12 5.25l6.25 6.25" />,
  check: <path d="m5 12.8 4.6 4.7L19 7" />,
  expand: <path d="M14 4.5h5.5V10M10 19.5H4.5V14M19 5l-5.5 5.5M5 19l5.5-5.5" />,
  spinner: <path d="M12 3.5a8.5 8.5 0 1 1-8.5 8.5" />,
  lock: (
    <>
      <path d="M8 10.5V7.75a4 4 0 0 1 8 0v2.75" />
      <rect x="5" y="10.5" width="14" height="10" rx="2.75" fill="currentColor" />
    </>
  ),
  unlock: (
    <>
      <path d="M8 10.5V7.25a4 4 0 0 1 7.6-1.7" />
      <rect x="5" y="10.5" width="14" height="10" rx="2.75" fill="currentColor" />
    </>
  ),
};

export function Icon({ name, className = "" }: { name: keyof typeof shapes; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {shapes[name]}
    </svg>
  );
}
