import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 py-20 text-center">
      <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-gold">
        Error 404
      </p>
      <h1 className="mt-3 font-serif text-[38px] font-semibold text-navy">
        Page not found
      </h1>
      <p className="mt-3 text-[15px] text-ink-muted">
        The page you are looking for may have moved or no longer exists.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-sm bg-navy px-5 py-2.5 text-[14px] font-semibold text-parchment hover:bg-navy-soft"
        >
          Return Home
        </Link>
        <Link
          href="/admission"
          className="rounded-sm border border-rule-strong bg-surface px-5 py-2.5 text-[14px] font-semibold text-navy hover:bg-stone"
        >
          Admissions &amp; Enquiry
        </Link>
      </div>
    </div>
  );
}
