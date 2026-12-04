/** The flags of Japan and Luxembourg, drawn as small rounded tiles (3:2). */
export function Flag({ country, className = "" }: { country: "jp" | "lu"; className?: string }) {
  return (
    <svg className={`flag ${className}`} viewBox="0 0 60 40" aria-hidden="true" focusable="false">
      {country === "jp" ? (
        <>
          <rect width="60" height="40" fill="#ffffff" />
          <circle cx="30" cy="20" r="11.5" fill="#bc002d" />
        </>
      ) : (
        <>
          <rect width="60" height="13.4" fill="#ed2939" />
          <rect y="13.3" width="60" height="13.4" fill="#ffffff" />
          <rect y="26.6" width="60" height="13.4" fill="#00a2e1" />
        </>
      )}
    </svg>
  );
}
