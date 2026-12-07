import Link from "next/link";

export default function Announce() {
  return (
    <div className="announce" id="announce">
      <p>
        {"Innovator of the Year awards are open. "}
        <Link href="/innovator-of-the-year/" prefetch={false}>
          Enter now
        </Link>
      </p>
      <button className="announce__close" id="announceClose" aria-label="Dismiss announcement">
        ×
      </button>
    </div>
  );
}
