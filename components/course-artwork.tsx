type CourseArtworkProps = {
  kind: "bible" | "technology";
};

export function CourseArtwork({ kind }: CourseArtworkProps) {
  if (kind === "bible") {
    return (
      <svg
        aria-hidden="true"
        className="course-artwork course-artwork-bible"
        fill="none"
        focusable="false"
        viewBox="0 0 320 180"
      >
        <circle cx="160" cy="90" r="67" stroke="currentColor" strokeOpacity=".22" />
        <circle cx="160" cy="90" r="84" stroke="currentColor" strokeOpacity=".1" />
        <path
          d="M92 51c22-8 43-5 68 8v74c-22-12-45-15-68-8V51Z"
          fill="currentColor"
          fillOpacity=".16"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M228 51c-22-8-43-5-68 8v74c22-12 45-15 68-8V51Z"
          fill="currentColor"
          fillOpacity=".1"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path d="M107 68c14-3 28-1 40 4m-40 12c14-3 28-1 40 4m26-16c11-4 23-5 36-2m-36 14c11-4 23-5 36-2" stroke="currentColor" strokeLinecap="round" strokeOpacity=".7" strokeWidth="2" />
        <path d="M160 38v23m-11-12h22" stroke="currentColor" strokeLinecap="round" strokeWidth="3" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className="course-artwork course-artwork-tech"
      fill="none"
      focusable="false"
      viewBox="0 0 320 180"
    >
      <circle cx="160" cy="90" r="68" stroke="currentColor" strokeOpacity=".2" />
      <path d="M99 54h122a8 8 0 0 1 8 8v66H91V62a8 8 0 0 1 8-8Z" fill="currentColor" fillOpacity=".12" stroke="currentColor" strokeWidth="2" />
      <path d="M80 137h160l-12 10H92l-12-10Z" fill="currentColor" fillOpacity=".24" stroke="currentColor" strokeWidth="2" />
      <path d="m137 91 13 12-13 12m29 0h19" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
      <circle cx="107" cy="69" r="3" fill="currentColor" />
      <circle cx="118" cy="69" r="3" fill="currentColor" fillOpacity=".6" />
    </svg>
  );
}
