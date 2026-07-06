import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy — HubVideo',
  description: 'HubVideo privacy policy. Learn how we collect, use, and protect your personal data, cookies, and analytics information.',
  alternates: { canonical: '/privacy' },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-2xl mx-auto px-6 py-16 sm:py-24">
        <a href="/" className="inline-flex items-center gap-2 text-sm text-white/40 hover:text-white/70 transition-colors duration-200 mb-10 focus-visible:outline-none focus-visible:underline" aria-label="Back to HubVideo home">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4" aria-hidden="true"><path fillRule="evenodd" d="M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z" clipRule="evenodd" /></svg>
          HubVideo
        </a>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">Privacy Policy</h1>
        <p className="text-white/35 text-sm mb-12">Last updated: July 7, 2026</p>

        <div className="space-y-8 text-sm sm:text-base leading-relaxed text-white/70">
          <section>
            <h2 className="text-lg font-semibold text-white mb-3">1. Introduction</h2>
            <p>HubVideo (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) operates the website hubvideo.online (the &quot;Service&quot;). This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website. Please read this policy carefully. By accessing or using the Service, you agree to the collection and use of information in accordance with this policy.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">2. Information We Collect</h2>
            <p className="mb-2">We may collect the following types of information:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li><strong className="text-white/90">Personal Data:</strong> Information you voluntarily provide, such as your name, email address, or any other contact details submitted through our contact form.</li>
              <li><strong className="text-white/90">Usage Data:</strong> Information collected automatically, including your IP address, browser type, operating system, referring URLs, pages viewed, and the dates and times of your visits.</li>
              <li><strong className="text-white/90">Cookies:</strong> Small data files stored on your device that help us improve the Service and understand how you interact with our website.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">3. Cookies and Tracking Technologies</h2>
            <p className="mb-2">We use cookies and similar tracking technologies to track activity on our Service and hold certain information. Cookies are files with a small amount of data which may include an anonymous unique identifier. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our Service.</p>
            <p>We use the following types of cookies:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li><strong className="text-white/90">Essential Cookies:</strong> Required for the operation of the Service.</li>
              <li><strong className="text-white/90">Analytics Cookies:</strong> Help us understand how visitors interact with the Service by collecting and reporting information anonymously.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">4. Analytics</h2>
            <p>We may use third-party analytics services to monitor and analyze the use of our Service. These services collect information sent by your browser or device, such as pages visited, time spent on pages, and links clicked. This information is aggregated and used to improve our Service. We do not link this aggregated data to any individual user. All analytics data is processed in a way that does not personally identify you.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">5. How We Use Your Information</h2>
            <p className="mb-2">We may use the information we collect for various purposes, including:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>To provide and maintain the Service</li>
              <li>To notify you about changes to our Service</li>
              <li>To provide customer support and respond to your inquiries</li>
              <li>To gather analysis or valuable insights to improve our Service</li>
              <li>To monitor the usage of the Service and detect technical issues</li>
              <li>To comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">6. Data Sharing and Disclosure</h2>
            <p>We do not sell, trade, or rent your personal information to third parties. We may share your information in the following situations:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li><strong className="text-white/90">Service Providers:</strong> With trusted third parties who assist us in operating the Service, subject to confidentiality agreements.</li>
              <li><strong className="text-white/90">Legal Requirements:</strong> If required by law, court order, or governmental regulation.</li>
              <li><strong className="text-white/90">Safety:</strong> To protect the rights, property, or safety of HubVideo, our users, or the public.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">7. Data Retention</h2>
            <p>We retain your personal information only for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law. Usage data and analytics information are typically retained for up to 26 months.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">8. Your Rights</h2>
            <p className="mb-2">Depending on your jurisdiction, you may have the following rights regarding your personal data:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>The right to access your personal data</li>
              <li>The right to rectify inaccurate or incomplete data</li>
              <li>The right to request deletion of your data</li>
              <li>The right to restrict processing of your data</li>
              <li>The right to data portability</li>
              <li>The right to object to processing</li>
              <li>The right to withdraw consent at any time</li>
            </ul>
            <p className="mt-2">To exercise any of these rights, please contact us using the details provided below.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">9. Data Security</h2>
            <p>We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">10. Children&apos;s Privacy</h2>
            <p>Our Service does not address anyone under the age of 13. We do not knowingly collect personal information from children under 13. If we discover that a child under 13 has provided us with personal information, we will delete such information immediately. If you are a parent or guardian and you are aware that your child has provided us with personal data, please contact us.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">11. Changes to This Policy</h2>
            <p>We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the &quot;Last updated&quot; date. You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">12. Contact Us</h2>
            <p>If you have any questions about this Privacy Policy, please contact us:</p>
            <ul className="list-none space-y-1 mt-2">
              <li>Website: <a href="https://hubvideo.online" target="_blank" rel="noopener noreferrer" className="text-white/90 hover:text-white transition-colors focus-visible:underline underline-offset-2">hubvideo.online</a></li>
              <li>Contact Page: <a href="/contact" className="text-white/90 hover:text-white transition-colors focus-visible:underline underline-offset-2">hubvideo.online/contact</a></li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}