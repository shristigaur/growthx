import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-24 pt-28 sm:pt-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_8%_8%,rgba(255,219,235,0.9),transparent_28%),radial-gradient(circle_at_92%_18%,rgba(220,255,235,0.85),transparent_28%),radial-gradient(circle_at_40%_88%,rgba(232,224,255,0.75),transparent_35%)]" />
      <div className="relative mx-auto max-w-7xl rounded-[36px] bg-white px-6 py-12 shadow-[0_30px_90px_rgba(117,93,62,0.12)] sm:px-10 lg:rounded-[64px] lg:px-16 lg:py-20">
        <div className="absolute left-5 top-24 hidden h-16 w-16 rotate-12 rounded-3xl bg-cyan-100 blur-sm md:block" />
        <div className="absolute bottom-16 right-12 hidden h-28 w-28 rounded-full bg-pink-100 blur-2xl md:block" />

        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative z-10">
            <div className="float-fast mb-6 inline-flex rotate-[-7deg] items-center border-2 border-dashed border-[#ff6b00] px-4 py-2 text-lg font-black text-[#ff6b00]">
              Welcome to
            </div>
            <h1 className="max-w-2xl text-5xl font-black leading-[0.95] tracking-normal text-[#253566] sm:text-6xl lg:text-7xl">
              Digital Marketing
              <span className="block text-[#ff6b00]">Agency</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#6f7895]">
              We build bright, measurable growth systems with strategy, content, ads, and conversion design moving together.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-[#f02fb3] to-[#ff6b00] px-9 py-4 text-sm font-black text-white shadow-[0_18px_38px_rgba(240,47,179,0.25)] transition-transform hover:-translate-y-1"
              >
                Contact us
                <span className="ml-4 grid h-8 w-8 place-items-center rounded-full bg-white/20">↗</span>
              </Link>
              <Link
                href="#services"
                className="inline-flex items-center justify-center rounded-full border border-[#ff8a2b] px-9 py-4 text-sm font-black text-[#253566] transition-transform hover:-translate-y-1 hover:bg-orange-50"
              >
                Our services
                <span className="ml-4 grid h-8 w-8 place-items-center rounded-full bg-[#ff8a2b] text-white">↓</span>
              </Link>
            </div>

            <div className="float-slow mt-16 w-fit rounded-[28px] bg-white px-6 py-5 shadow-[0_18px_48px_rgba(38,52,95,0.12)]">
              <div className="text-5xl font-black text-[#253566]">4.7</div>
              <div className="mt-2 text-[#ffb000]">★★★★★</div>
              <p className="mt-2 text-sm font-semibold text-[#6f7895]">1,938 Rating</p>
              <p className="text-sm text-[#42a5ff]">Google Review</p>
            </div>
          </div>

          <div className="relative min-h-140">
            <div className="absolute left-12 top-28 h-80 w-72 overflow-hidden rounded-[42px] bg-[#ffd54a] shadow-[0_28px_60px_rgba(255,107,0,0.2)]">
              <Image
                src="/img1.jpg"
                alt="Marketing specialist reviewing campaign updates"
                fill
                sizes="(max-width: 1024px) 288px, 300px"
                className="object-cover"
              />
            </div>
            <div className="absolute right-7 top-10 h-80 w-72 overflow-hidden rounded-t-[42px] rounded-b-[110px] bg-[#6a4bd8] shadow-[0_28px_70px_rgba(79,62,173,0.22)]">
              <Image
                src="/img2.jpg"
                alt="Digital strategist working on a laptop"
                fill
                sizes="(max-width: 1024px) 288px, 300px"
                className="object-cover"
              />
            </div>

            <div className="orbit-line absolute left-28 top-40 h-80 w-80 rounded-full border-2 border-[#ff7a1a]/80 border-l-transparent border-t-transparent" />
            <div className="float-medium absolute left-0 top-44 grid h-14 w-14 place-items-center rounded-2xl bg-linear-to-br from-[#f04ab8] to-[#ff8a2b] text-3xl text-white shadow-xl">◎</div>
            <div className="float-fast absolute right-2 top-28 grid h-14 w-14 place-items-center rounded-2xl bg-linear-to-br from-[#42a5ff] to-[#185adb] text-3xl font-black text-white shadow-xl">f</div>
            <div className="float-slow absolute right-10 top-64 grid h-14 w-14 place-items-center rounded-2xl bg-linear-to-br from-[#2ccfff] to-[#1d8dff] text-2xl font-black text-white shadow-xl">t</div>
            <div className="float-medium absolute bottom-28 left-10 grid h-14 w-14 place-items-center rounded-2xl bg-linear-to-br from-[#28d0ff] to-[#1677ff] text-2xl text-white shadow-xl">↗</div>
            <div className="pulse-soft absolute right-0 top-48 grid h-12 w-12 place-items-center rounded-full bg-[#ff356f] text-xl text-white shadow-xl">♥</div>

            <div className="float-slow absolute bottom-16 right-20 rounded-[28px] bg-white px-8 py-7 text-center shadow-[0_22px_60px_rgba(38,52,95,0.16)]">
              <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-[#fff3cf] text-2xl">🏅</div>
              <p className="max-w-24 text-sm font-black leading-5 text-[#253566]">Best Winning Award</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
