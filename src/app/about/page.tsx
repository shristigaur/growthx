export default function About() {
  return (
    <div className="pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-extrabold text-foreground mb-8">About GrowthX</h1>
        
        <div className="prose prose-lg dark:prose-invert text-foreground/80 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-foreground">Who We Are</h2>
            <p>
              Founded at the intersection of data science and creative strategy, GrowthX is a performance-first digital marketing agency. We don&apos;t just chase metrics; we engineer sustainable growth for brands that refuse to settle for the status quo.
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
            <section className="bg-gray-50 dark:bg-gray-900 p-8 rounded-2xl">
              <h2 className="text-xl font-bold text-primary mb-4">Our Mission</h2>
              <p className="text-sm leading-relaxed">
                To empower ambitious businesses by providing transparent, data-driven marketing solutions that turn complex digital landscapes into clear competitive advantages.
              </p>
            </section>

            <section className="bg-gray-50 dark:bg-gray-900 p-8 rounded-2xl">
              <h2 className="text-xl font-bold text-primary mb-4">Our Vision</h2>
              <p className="text-sm leading-relaxed">
                To become the global benchmark for marketing efficiency, where every marketing dollar is backed by predictive intelligence and every campaign is a bridge to authentic brand-consumer connection.
              </p>
            </section>
          </div>

          <section className="mt-12">
            <h2 className="text-2xl font-bold text-foreground">The GrowthX Edge</h2>
            <p>
              While others guess, we calculate. Our methodology combines high-velocity testing with granular audience segmentation to ensure your brand doesn&apos;t just reach people, but moves them to action. We operate as an extension of your team, focused entirely on your bottom line.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
