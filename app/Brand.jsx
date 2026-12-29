export function Mark() {
  return (
    <svg aria-hidden="true" width="42" height="36" viewBox="0 0 52 44" fill="#fa501b">
      <g transform="translate(7.4 5) skewX(-12)">
        <path d="M5 0H21V22Q21 34 9 34H0V26H8Q12 26 12 22V8H5Z"/>
        <path d="M45 0L41 8H32Q29 8 29 10Q29 12 32 13L38 15Q45 17 45 24Q45 34 34 34H19L23 26H34Q37 26 37 24Q37 22 34 21L28 19Q21 17 21 10Q21 0 32 0Z" transform="translate(5 0) scale(.88 1)"/>
      </g>
    </svg>
  );
}
export function Arrow({ direction = "out" }) {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d={
          {
            out: "M5 19 19 5M5 5h14v14",
            down: "M12 3v18m-7-7 7 7 7-7",
            download: "M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5",
            back: "M21 12H3m7-7-7 7 7 7",
            next: "M3 12h18m-7-7 7 7-7 7",
            search: "M17 17l5 5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0",
          }[direction]
        }
      />
    </svg>
  );
}
export function Footer() {
  return (
    <footer className="wrap">
      <a className="brand" aria-label="JS Devs home" href="#top">
        <Mark />
        <span>Devs</span>
      </a>
      <span>© {new Date().getFullYear()} · General Santos City, PH</span>
      <a href="#top">Back to top ↑</a>
    </footer>
  );
}
