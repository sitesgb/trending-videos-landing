import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service — HubVideo',
  description: 'HubVideo terms of service. Read the terms and conditions that govern your use of HubVideo and its services.',
  alternates: { canonical: '/terms' },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-2xl mx-auto px-6 py-16 sm:py-24">
        <a href="/" className="inline-flex items-center gap-2 text-sm text-white/40 hover:text-white/70 transition-colors duration-200 mb-10 focus-visible:outline-none focus-visible:underline" aria-label="Back to HubVideo home">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4" aria-hidden="true"><path fillRule="evenodd" d="M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z" clipRule="evenodd" /></svg>
          HubVideo
        </a>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">Terms of Service</h1>
        <p className="text-white/35 text-sm mb-12">Last updated: July 7, 2026</p>

        <div className="space-y-8 text-sm sm:text-base leading-relaxed text-white/70">
          <section>
            <h2 className="text-lg font-semibold text-white mb-3">1. Acceptance of Terms</h2>
            <p>By accessing or using HubVideo (the &quot;Service&quot;), available at hubvideo.online, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you must not use the Service. These terms apply to all visitors, users, and others who access or use the Service.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">2. Use of the Service</h2>
            <p className="mb-2">You agree to use the Service only for lawful purposes and in accordance with these Terms. You are responsible for your conduct while using the Service. When using the Service, you must not:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Use the Service in any way that violates any applicable law or regulation</li>
              <li>Attempt to gain unauthorized access to any portion of the Service, other accounts, or computer systems connected to the Service</li>
              <li>Interfere with or disrupt the Service, servers, or networks connected to the Service</li>
              <li>Upload, transmit, or distribute any malicious software, viruses, or harmful code</li>
              <li>Scrape, crawl, or use automated tools to collect data from the Service without our prior written consent</li>
              <li>Impersonate any person or entity or misrepresent your affiliation with any person or entity</li>
              <li>Use the Service to send spam, unsolicited messages, or promotional material</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">3. Intellectual Property</h2>
            <p className="mb-2">The Service and its original content (excluding content provided by users), features, and functionality are and will remain the exclusive property of HubVideo and its licensors. The Service is protected by copyright, trademark, and other laws of both the United States and foreign countries. Our trademarks, service marks, and trade dress may not be used in connection with any product or service without the prior written consent of HubVideo.</p>
            <p className="mt-2">Video content accessible through the Service is the property of its respective owners and may be protected by copyright. HubVideo does not claim ownership of third-party video content and provides links to external platforms for viewing purposes only.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">4. User Responsibilities</h2>
            <p className="mb-2">As a user of the Service, you acknowledge and agree that:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>You are solely responsible for any content you submit or transmit through the Service</li>
              <li>You must not use the Service for any illegal or unauthorized purpose</li>
              <li>You are responsible for maintaining the confidentiality of any account credentials</li>
              <li>You must immediately notify us of any unauthorized use of your account</li>
              <li>You understand that the Service may contain links to third-party websites and we are not responsible for the content, privacy policies, or practices of those sites</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">5. Third-Party Links</h2>
            <p>The Service may contain links to third-party websites or services that are not owned or controlled by HubVideo. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party websites or services. We strongly advise you to read the terms and conditions and privacy policies of any third-party websites or services that you visit. The inclusion of any link does not imply our endorsement of the linked website or service.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">6. Limitation of Liability</h2>
            <p className="mb-2">In no event shall HubVideo, its directors, employees, partners, agents, suppliers, or affiliates be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Your access to or use of or inability to access or use the Service</li>
              <li>Any conduct or content of any third party on the Service</li>
              <li>Any content obtained from the Service</li>
              <li>Unauthorized access, use, or alteration of your transmissions or content</li>
            </ul>
            <p className="mt-2">In jurisdictions that do not allow the exclusion or limitation of liability for consequential or incidental damages, our liability shall be limited to the maximum extent permitted by law.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">7. Disclaimer</h2>
            <p>The Service is provided on an &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; basis. HubVideo makes no warranties, expressed or implied, and hereby disclaims all warranties, including without limitation, implied warranties of merchantability, fitness for a particular purpose, and non-infringement. HubVideo does not warrant that the Service will function uninterrupted, secure, or error-free. We do not guarantee the accuracy, reliability, or completeness of any content obtained through the Service.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">8. Indemnification</h2>
            <p>You agree to defend, indemnify, and hold harmless HubVideo and its licensors and licensees from and against any claims, actions, demands, liabilities, and settlements including without limitation, reasonable legal and accounting fees, resulting from or alleged to result from your violation of these Terms or your use of the Service.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">9. Governing Law</h2>
            <p>These Terms shall be governed and construed in accordance with applicable laws, without regard to conflict of law provisions. Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights. If any provision of these Terms is held to be invalid or unenforceable by a court, the remaining provisions of these Terms will remain in effect.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">10. Changes to Terms</h2>
            <p>We reserve the right to modify or replace these Terms at any time. If a revision is material, we will provide at least 30 days&apos; notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion. By continuing to access or use the Service after those revisions become effective, you agree to be bound by the revised terms.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">11. Contact Us</h2>
            <p>If you have any questions about these Terms of Service, please contact us:</p>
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