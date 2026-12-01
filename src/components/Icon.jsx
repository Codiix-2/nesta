/**
 * The site's whole icon set, inline so nothing extra is fetched.
 *
 * All glyphs are drawn on a 24x24 grid with a 1.5 stroke, which is what keeps
 * them looking like one family next to the hairline typography.
 */
const paths = {
  phone:
    "M6.6 3h-.9A2.7 2.7 0 0 0 3 5.7c0 8.1 7.2 15.3 15.3 15.3A2.7 2.7 0 0 0 21 18.3v-.9a1.5 1.5 0 0 0-1.1-1.45l-3-.75a1.5 1.5 0 0 0-1.55.6l-.7 1a12 12 0 0 1-5.4-5.4l1-.7a1.5 1.5 0 0 0 .6-1.55l-.75-3A1.5 1.5 0 0 0 8.65 3Z",
  mail: "M3 7.5 12 13l9-5.5M3.75 5.25h16.5a.75.75 0 0 1 .75.75v12a.75.75 0 0 1-.75.75H3.75A.75.75 0 0 1 3 18V6a.75.75 0 0 1 .75-.75Z",
  pin: "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z|M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z|M12 7.5V12l3 2",
  arrowRight: "M4.5 12h15M13.5 6l6 6-6 6",
  arrowUpRight: "M7 17 17 7M9 7h8v8",
  chevronDown: "M6 9.5l6 6 6-6",
  close: "M6 6l12 12M18 6 6 18",
  menu: "M3.5 7h17M3.5 12h17M3.5 17h17",
  check: "M4.5 12.75 9 17.25 19.5 6.75",
  globe:
    "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z|M3.3 9h17.4M3.3 15h17.4|M12 3c-2.4 2.4-3.6 5.4-3.6 9s1.2 6.6 3.6 9c2.4-2.4 3.6-5.4 3.6-9S14.4 5.4 12 3Z",
  calendar:
    "M4.5 5.25h15a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75h-15a.75.75 0 0 1-.75-.75V6a.75.75 0 0 1 .75-.75Z|M3.75 10h16.5M8 3v4M16 3v4",
  users:
    "M15.75 20v-1.5a3.75 3.75 0 0 0-3.75-3.75H7.5A3.75 3.75 0 0 0 3.75 18.5V20|M9.75 11.5a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5|M20.25 20v-1.5a3.75 3.75 0 0 0-2.8-3.62M15.5 4.13a3.75 3.75 0 0 1 0 7.24",
  bag: "M5.25 7.5h13.5l1.1 12a.75.75 0 0 1-.75.82H4.9a.75.75 0 0 1-.75-.82l1.1-12Z|M9 7.5V6a3 3 0 0 1 6 0v1.5",
  plate:
    "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z|M12 17.25a5.25 5.25 0 1 0 0-10.5 5.25 5.25 0 0 0 0 10.5Z",
  wine: "M7.5 3h9l-.6 6a3.9 3.9 0 0 1-7.8 0L7.5 3Z|M12 15v6M8.5 21h7",
  gift: "M3.75 9.75h16.5v10.5a.75.75 0 0 1-.75.75H4.5a.75.75 0 0 1-.75-.75V9.75Z|M3 6.75h18v3H3v-3ZM12 6.75V21|M12 6.75S10.5 3 8.25 3a2.25 2.25 0 0 0 0 3.75M12 6.75S13.5 3 15.75 3a2.25 2.25 0 0 1 0 3.75",
  sparkle: "M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9L12 3Z",
  star: "M12 3.5l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3.5Z",
  quote:
    "M9.5 6.5C6.9 7.7 5.5 10 5.5 13v4.5h5V11H8c0-1.6.6-2.8 1.5-3.4V6.5Zm9 0C15.9 7.7 14.5 10 14.5 13v4.5h5V11H17c0-1.6.6-2.8 1.5-3.4V6.5Z",
  instagram:
    "M7.5 3.75h9a3.75 3.75 0 0 1 3.75 3.75v9a3.75 3.75 0 0 1-3.75 3.75h-9A3.75 3.75 0 0 1 3.75 16.5v-9A3.75 3.75 0 0 1 7.5 3.75Z|M12 15.75a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5Z|M16.9 7.4h.01",
  facebook:
    "M13.5 21v-8.25h2.75l.5-3.25H13.5V7.6c0-.9.3-1.6 1.7-1.6h1.6V3.1A22 22 0 0 0 14.4 3c-2.6 0-4.4 1.6-4.4 4.4v2.1H7.5v3.25H10V21h3.5Z",
  linkedin:
    "M4.5 9.75h3v10.5h-3V9.75Zm1.5-5.5a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5Z|M10.5 20.25V9.75h3v1.4a3.6 3.6 0 0 1 3.1-1.6c2.3 0 3.9 1.5 3.9 4.6v6.1h-3v-5.6c0-1.5-.6-2.3-1.8-2.3-1 0-1.7.7-2 1.4-.1.3-.2.7-.2 1v5.5h-3Z",
};

export default function Icon({
  name,
  size = 20,
  className = "",
  strokeWidth = 1.5,
  filled = false,
  ...rest
}) {
  const d = paths[name];
  if (!d) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...rest}
    >
      {d.split("|").map((segment, i) => (
        <path key={i} d={segment} />
      ))}
    </svg>
  );
}
