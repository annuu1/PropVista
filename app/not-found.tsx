import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section-wrap mt-16 text-center">
      <h1 className="text-4xl font-bold">Page Not Found</h1>
      <p className="mt-3 text-brand-700">The page you requested does not exist.</p>
      <Link href="/" className="mt-6 inline-block rounded-md bg-brand-600 px-4 py-2 text-white">
        Return Home
      </Link>
    </section>
  );
}
