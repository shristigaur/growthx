'use client';

import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState<'' | 'success' | 'error'>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus(''), 3000);
    } else {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-24 text-[#253566]">
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-white" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="mb-3 text-sm font-black text-[#ff6b00]">Contact us</p>
          <h1 className="text-4xl font-black mb-4 md:text-5xl">Let&apos;s hear about your growth goals</h1>
          <p className="text-[#6f7895]">Ready to accelerate your growth? Let&apos;s talk strategy.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 rounded-[36px] bg-white p-6 shadow-[0_28px_80px_rgba(38,52,95,0.1)] md:p-10">
          <div className="space-y-8">
            <div className="float-slow p-6 bg-[#fff7ee] rounded-[28px] border border-[#ffe1c2]">
              <h2 className="text-xl font-black mb-4">Direct Communication</h2>
              <div className="space-y-4">
                <a href="tel:+15551234567" className="flex items-center gap-3 text-[#ff6b00] hover:underline">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>Call Now: +1 (555) 123-4567</span>
                </a>
                <div className="flex items-center gap-3 text-[#6f7895]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>hello@growthx.com</span>
                </div>
              </div>
            </div>

            <div className="float-medium p-6 bg-linear-to-r from-[#f02fb3] to-[#ff6b00] text-white rounded-[28px]">
              <h2 className="text-xl font-black mb-2">Need an Audit?</h2>
              <p className="mb-4 opacity-90">Get a free digital marketing analysis for your brand today.</p>
              <button className="bg-white text-[#ff6b00] px-6 py-3 rounded-full font-black hover:bg-gray-100 transition-colors">
                Claim Free Audit
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">Full Name</label>
              <input
                type="text"
                id="name"
                required
                className="w-full px-4 py-4 rounded-2xl border border-[#ffe1c2] bg-[#fffaf6] focus:ring-2 focus:ring-[#ff8a2b] outline-none transition-all"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">Email Address</label>
              <input
                type="email"
                id="email"
                required
                className="w-full px-4 py-4 rounded-2xl border border-[#ffe1c2] bg-[#fffaf6] focus:ring-2 focus:ring-[#ff8a2b] outline-none transition-all"
                placeholder="john@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
              <textarea
                id="message"
                required
                rows={4}
                className="w-full px-4 py-4 rounded-2xl border border-[#ffe1c2] bg-[#fffaf6] focus:ring-2 focus:ring-[#ff8a2b] outline-none transition-all"
                placeholder="How can we help your business grow?"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
            </div>
            <button
              type="submit"
              className="w-full bg-linear-to-r from-[#ff9f1c] to-[#ff6b00] text-white py-4 rounded-full font-black text-lg shadow-[0_16px_36px_rgba(255,107,0,0.25)] transition-all hover:-translate-y-1 active:scale-[0.98]"
            >
              Enquire Now
            </button>
            {status === 'success' && (
              <p className="text-green-600 text-center font-medium">Message sent successfully!</p>
            )}
            {status === 'error' && (
              <p className="text-red-600 text-center font-medium">Please fill in all fields.</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
