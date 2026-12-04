import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main" className="mx-auto flex max-w-2xl flex-1 flex-col justify-center px-6 py-24">
      <p className="text-sm font-medium text-muted">404</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">This page doesn&rsquo;t exist.</h1>
      <p className="mt-4 text-muted">The link may be old, or the address may have a typo.</p>
      <Link href="/" className="mt-8 w-fit rounded-md bg-accent px-4 py-2 font-medium text-accent-fg">
        Back to the homepage
      </Link>
    </main>
  );
}
