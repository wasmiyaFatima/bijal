import Image from "next/image";

/** The client's crest with the BIJAL wordmark and its line, as the deck sets them. */
export function Logo({ href = "#top", label = "BIJAL" }: { href?: string; label?: string }) {
  return (
    <a className="logo" href={href} aria-label={label}>
      <Image className="logo__crest" src="/brand/crest-240.png" width={222} height={240} alt="" priority />
      <span className="logo__type" aria-hidden="true">
        <span className="logo__name">BIJAL</span>
        <span className="logo__tag">Business Initiative Japan Luxembourg</span>
      </span>
    </a>
  );
}
