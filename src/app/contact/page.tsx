'use client';

import { useState, type FormEvent } from 'react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-2xl mx-auto px-6 py-16 sm:py-24">
        <a href="/" className="inline-flex items-center gap-2 text-sm text-white/40 hover:text-white/70 transition-colors duration-200 mb-10 focus-visible:outline-none focus-visible:underline" aria-label="Back to HubVideo home">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4" aria-hidden="true"><path fillRule="evenodd" d="M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z" clipRule="evenodd" /></svg>
          HubVideo
        </a>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">Contact Us</h1>
        <p className="text-white/50 text-sm sm:text-base mb-12 max-w-md">
          Have a question, feedback, or need support? We&apos;d love to hear from you. Fill out the form below and we&apos;ll get back to you as soon as possible.
        </p>

        <div className="grid gap-12">
          {/* Contact Form */}
          {submitted ? (
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 sm:p-10 text-center" role="alert">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-white/70" aria-hidden="true">
                  <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-white mb-2">Message Sent</h2>
              <p className="text-white/50 text-sm">Thank you for reaching out. We&apos;ll respond within 24–48 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-white/60 mb-1.5">
                  Name <span className="text-red-400/80" aria-hidden="true">*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your full name"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/25 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/25 transition-all duration-200"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-white/60 mb-1.5">
                  Email <span className="text-red-400/80" aria-hidden="true">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/25 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/25 transition-all duration-200"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-white/60 mb-1.5">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  autoComplete="off"
                  placeholder="What is this about?"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/25 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/25 transition-all duration-200"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-white/60 mb-1.5">
                  Message <span className="text-red-400/80" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell us how we can help..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/25 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-white/25 transition-all duration-200 resize-y min-h-[120px]"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto bg-white text-black font-medium text-sm px-8 py-3 rounded-xl hover:bg-white/90 active:scale-[0.98] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )}

          {/* Info Cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-white mb-1">Email</h3>
              <p className="text-sm text-white/45">support@hubvideo.online</p>
            </div>
            <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-white mb-1">Response Time</h3>
              <p className="text-sm text-white/45">We typically respond within 24–48 hours during business days.</p>
            </div>
          </div>

          {/* Privacy Notice */}
          <div className="border border-white/10 rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-white mb-2">Privacy Notice</h3>
            <p className="text-sm text-white/40 leading-relaxed">
              Your personal information is handled in accordance with our{' '}
              <a href="/privacy" className="text-white/70 hover:text-white underline underline-offset-2 transition-colors focus-visible:outline-none">
                Privacy Policy
              </a>
              . We collect only the information you provide through this form to respond to your inquiry. Your data is never sold or shared with third parties for marketing purposes.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}