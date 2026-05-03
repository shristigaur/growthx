import Link from 'next/link';

export default function Header() {
  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About us', href: '#about' },
    { name: 'Services', href: '#services' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
      <div className="mx-auto max-w-7xl rounded-full border border-white/70 bg-white/85 px-5 shadow-[0_18px_50px_rgba(255,126,28,0.12)] backdrop-blur-xl">
        <div className="flex h-16 items-center justify-between">
          <div className="shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-black tracking-tight text-[#253566]">
              GrowthX
            </Link>
          </div>
          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="relative text-sm font-semibold text-[#253566]/70 transition-colors hover:text-[#ff6b00]"
              >
                {item.name}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/login"
              className="hidden rounded-full border border-[#ffe1c2] px-4 py-3 text-sm font-bold text-[#253566] transition-colors hover:bg-[#fff7ee] sm:inline-flex"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="hidden rounded-full bg-[#253566] px-4 py-3 text-sm font-bold text-white shadow-[0_12px_28px_rgba(38,52,95,0.18)] transition-transform hover:-translate-y-0.5 md:inline-flex"
            >
              Sign Up
            </Link>
            <Link
              href="#contact"
              className="rounded-full bg-linear-to-r from-[#ff9f1c] to-[#ff6b00] px-5 py-3 text-sm font-bold text-white shadow-[0_12px_28px_rgba(255,107,0,0.28)] transition-transform hover:-translate-y-0.5"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
