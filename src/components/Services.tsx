const services = [
  {
    title: 'Precision SEO',
    description: 'Dominate search rankings with AI-optimized keyword strategies and technical architecture that robots and humans love.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
  },
  {
    title: 'Performance Ads',
    description: 'Maximize ROI with hyper-targeted PPC campaigns on Google, Meta, and LinkedIn using predictive audience modeling.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
  {
    title: 'Strategic Branding',
    description: 'Craft a compelling visual identity and voice that resonates with your core demographic and builds long-term equity.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.172-1.172a4 4 0 115.656 5.656L15 13" />
      </svg>
    ),
  },
  {
    title: 'Content Velocity',
    description: 'Scale your content production without sacrificing quality, using deep-research narratives that drive actual conversions.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
  },
  {
    title: 'Email Automation',
    description: 'Automate your revenue with behavioral-driven email flows that nurture leads into loyal brand advocates while you sleep.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'CRO & Analytics',
    description: 'Turn data into decisions. We identify friction points in your funnel and optimize every click for maximum conversion.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="relative scroll-mt-24 overflow-hidden py-24">
      <div className="absolute left-0 top-8 -z-10 h-80 w-80 rounded-full bg-[#e6f8ff] blur-3xl" />
      <div className="absolute bottom-0 right-0 -z-10 h-80 w-80 rounded-full bg-[#ffe5f5] blur-3xl" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="mb-3 text-sm font-black text-[#ff6b00]">Our services</p>
          <h2 className="text-3xl md:text-5xl font-black text-[#253566]">Discover the best services available for you</h2>
          <p className="mt-4 text-lg text-[#6f7895] max-w-2xl mx-auto">
            Search, social, creative, and conversion work shaped into one moving growth system.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group float-slow rounded-[28px] border border-white bg-white p-8 shadow-[0_18px_50px_rgba(38,52,95,0.08)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_26px_70px_rgba(255,107,0,0.14)]"
              style={{ animationDelay: `${index * 0.35}s` }}
            >
              <div className="mb-6 grid h-16 w-16 place-items-center rounded-2xl bg-[#fff3e6] text-[#ff6b00] transition-transform duration-300 group-hover:scale-110">
                {service.icon}
              </div>
              <h3 className="text-xl font-black mb-3 text-[#253566]">{service.title}</h3>
              <p className="text-[#6f7895] leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
