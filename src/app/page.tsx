import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Footer from '@/components/Footer';
import Contact from '@/components/Contact';
import AuthPopup from '@/components/AuthPopup';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <AuthPopup />
      <main className="flex-grow">
        <Hero />
        <Services />
        <section id="about" className="relative scroll-mt-24 overflow-hidden py-24">
          <div className="absolute left-8 top-16 h-40 w-40 rounded-[48px] bg-[#eee8ff] blur-xl" />
          <div className="max-w-7xl mx-auto grid items-center gap-12 px-4 md:grid-cols-2">
            <div className="relative min-h-[420px]">
              <div className="float-slow absolute left-2 top-20 h-72 w-72 rounded-[80px] bg-[#ebe5ff]" />
              <div className="float-medium absolute left-24 top-28 rounded-[30px] bg-white p-8 shadow-[0_22px_60px_rgba(38,52,95,0.12)]">
                <div className="mb-6 flex gap-6 text-3xl text-[#1d8dff]">
                  <span>f</span>
                  <span>t</span>
                  <span className="text-[#f04ab8]">◎</span>
                </div>
                <div className="h-32 w-72 rounded-[28px] bg-linear-to-br from-[#fff7dc] to-[#ffd8ef]" />
              </div>
              <div className="pulse-soft absolute bottom-2 right-12 h-44 w-44 rounded-full bg-gradient-to-br from-[#fff2ba] to-[#ff9d32]" />
            </div>
            <div>
              <p className="mb-4 text-sm font-black text-[#ff6b00]">Something about us</p>
              <h2 className="max-w-xl text-4xl font-black leading-tight text-[#253566] md:text-6xl">
                We made a promise increasing your business&apos;s ability to succeed
              </h2>
              <div className="mt-10 grid gap-5">
                <div className="float-fast rounded-[24px] bg-white p-6 shadow-[0_18px_50px_rgba(38,52,95,0.08)]">
                  <p className="font-black text-[#253566]">World best search engine optimizers.</p>
                </div>
                <div className="float-medium rounded-[24px] bg-white p-6 shadow-[0_18px_50px_rgba(38,52,95,0.08)]">
                  <p className="font-black text-[#253566]">Creative campaigns that keep moving.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
