import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-slate-100">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900">
            <Image src="/logo.png" alt="Load Lounge" width={28} height={28} />
          </span>
          <span className="text-xl font-bold text-slate-900">Load Lounge</span>
        </Link>

        <nav className="hidden items-center gap-8 text-slate-600 md:flex">
          <Link href="/" className="hover:text-slate-900">
            Home
          </Link>
          <Link href="/#services" className="hover:text-slate-900">
            Services
          </Link>
          <Link href="/#contact" className="hover:text-slate-900">
            Contact
          </Link>
        </nav>

        <Link
          href="/quote"
          className="rounded-lg bg-navy-900 px-5 py-2.5 font-semibold text-white transition hover:bg-navy-800"
        >
          Get Instant Quote
        </Link>
      </div>
    </header>
  );
}
