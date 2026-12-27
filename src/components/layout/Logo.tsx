/** The site's mark: sun over three towers on the water, with its name */
export default function Logo() {
  return (
    <>
      <svg viewBox="0 0 48 46" fill="none" aria-hidden="true">
        <path fill="#ff7955" d="M5 27a19 19 0 0 1 38 0Z" />
        <path fill="#ffb77f" d="M7 18h34l1.45 3H5.55zM5 24h38v3H5z" />
        <path fill="currentColor" stroke="var(--logo-gap,#fff)" strokeWidth="1.75" d="M4 34V22l9-4v14h2V12l6-3v22h2V4l8-3v30h2V15l7 3v14l4 1v3H4Z" />
        <path d="M2 34q9-4 21 0t23 0M5 39q7-3 18 0t20 0" stroke="var(--logo-water,#007f82)" strokeWidth="3.2" strokeLinecap="round" />
      </svg>
      <span>preconstruction<br />miami<i>.</i></span>
    </>
  );
}
