import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[80vh] flex-col items-start justify-center pt-20">
      <p className="eyebrow">404</p>
      <h1 className="heading mt-5 text-5xl sm:text-7xl">This page has gone quiet.</h1>
      <p className="mt-6 max-w-md text-ink-soft">The page you are looking for may have moved. Let us get you back on track.</p>
      <Link href="/" className="mt-10 rounded-full bg-ink px-7 py-4 text-sand transition-colors hover:bg-clay-dark">Return home</Link>
    </section>
  );
}
