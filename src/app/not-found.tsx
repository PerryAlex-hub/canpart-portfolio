import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] flex-col items-center justify-center px-gutter text-center">
      <p className="t-label text-bone/40">Error 404</p>
      <h1 className="t-display mt-6 text-[clamp(3rem,16vw,11rem)] leading-[0.82]">Lost</h1>
      <p className="mt-6 max-w-[38ch] text-bone/55">
        That page isn&apos;t in the archive. The work, however, very much is.
      </p>
      <Link
        href="/work/"
        className="mt-10 inline-flex items-center gap-3 rounded-full bg-bone px-7 py-4 t-label text-ink transition-colors duration-500 hover:bg-cyan"
      >
        See the work
      </Link>
    </section>
  );
}
