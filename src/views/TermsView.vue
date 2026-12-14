<template>
  <div class="terms-page">
    <div class="container">
      <p class="eyebrow">Legal</p>
      <h1 class="page-title">Terms of Service</h1>
      <p class="page-intro">
        These terms explain how Intellireading works and what you can expect from the service. Last updated:
        December 2026.
      </p>

      <div class="terms-content">
        <section class="terms-section">
          <h2>Service Description</h2>
          <p>
            Intellireading is a free tool that transforms non-DRM EPUB and KEPUB files into metaguided editions by
            applying visual reading guides to the text. By default, processing happens locally in your browser
            using WebAssembly, without creating an account or uploading your book to our servers.
          </p>
          <p>
            We are committed to improving the reading experience and may continue to add or refine features in the
            future.
          </p>
        </section>

        <section class="terms-section">
          <h2>User Responsibilities</h2>
          <p>
            You are responsible for ensuring that you have the legal right to process any file you use with the
            service. Please only submit non-DRM files and content you are allowed to use. Do not use the service
            for unlawful, offensive or infringing material.
          </p>
        </section>

        <section class="terms-section">
          <h2>Privacy and Data Processing</h2>
          <p>
            In the standard local-processing mode, your selected file is processed entirely in your browser. The
            file is not uploaded to us, and we do not receive, store or have access to your book. No account is
            required and we do not use tracking cookies.
          </p>
          <p>
            To run the converter, your browser downloads open-source runtime and package assets from third-party
            content delivery networks such as jsDelivr and PyPI. A service worker may cache those assets and page
            files locally on your device so the tool can work offline and load faster on future visits.
          </p>
          <p>
            If server-based conversion is enabled and local processing is unavailable, your file may be transmitted
            to our conversion API solely to perform the requested conversion. In that case the file is returned to
            you after processing and is not retained for other purposes.
          </p>
        </section>

        <section class="terms-section">
          <h2>Third-Party Services and Links</h2>
          <p>
            The website links to third-party services such as GitHub, Calibre plugin repositories and donation
            pages. We are not responsible for the content, security or privacy practices of those third-party
            sites. If server-based conversion is enabled, a security verification widget may be loaded from
            Cloudflare only when that mode is used.
          </p>
        </section>

        <section class="terms-section">
          <h2>Data Security</h2>
          <p>
            We take reasonable measures to protect the website and any server infrastructure involved in optional
            server-based conversion. However, no service can guarantee absolute security, so please keep sensitive
            or confidential documents offline.
          </p>
        </section>

        <section class="terms-section">
          <h2>Intellectual Property</h2>
          <p>
            Intellireading is open source and respects the intellectual property rights of others. You must not
            process or distribute content that you do not have the rights to use. The project name, website design
            and original content remain the property of their respective owners.
          </p>
        </section>

        <section class="terms-section">
          <h2>Limitation of Liability</h2>
          <p>
            Intellireading is provided free of charge and on an “as is” basis, without warranties of any kind. To
            the extent permitted by law, we are not liable for any damages or losses resulting from the use of the
            service or from files processed with it.
          </p>
        </section>

        <section class="terms-section">
          <h2>Service Availability and Changes</h2>
          <p>
            We aim to keep the service available but cannot guarantee uninterrupted access. Features, third-party
            dependencies and these terms may be updated or changed at any time. Continued use of the service after
            changes means you accept the updated terms.
          </p>
        </section>

        <section class="terms-section">
          <h2>Age Restriction</h2>
          <p>
            The service is intended for users who are at least 13 years old. If you are under 13, please ask a
            parent or legal guardian to use the service on your behalf.
          </p>
        </section>

        <section class="terms-section">
          <h2>Governing Law</h2>
          <p>
            These terms are governed by and construed in accordance with the laws of the European Union, without
            regard to conflict-of-law provisions. Any disputes will be subject to the competent courts of the
            European Union.
          </p>
        </section>

        <section class="terms-section">
          <h2>Contact</h2>
          <p>
            If you have any questions about these terms or the service, contact us at
            <strong>intellireading at hugobatista.com</strong>.
          </p>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useHead } from '@unhead/vue'
import { pageHead } from '../seo'

useHead(
  pageHead({
    title: 'Terms of Service | Intellireading',
    description:
      'Terms of Service for Intellireading, including local EPUB processing, privacy, third-party services and user responsibilities.',
    path: '/terms',
  }),
)
</script>

<style scoped>
.terms-page {
  padding: 64px 0 84px;
}

.page-title {
  font-size: clamp(2.1rem, 4vw, 3rem);
  font-weight: 800;
  color: var(--text);
  margin-bottom: 12px;
}

.page-intro {
  max-width: 680px;
  color: var(--text-muted);
  font-size: 1rem;
  line-height: 1.7;
  margin-bottom: 40px;
}

.terms-content {
  max-width: 760px;
}

.terms-section {
  padding: 24px 0;
  border-top: 1px solid var(--border);
}

.terms-section h2 {
  font-size: 1.28rem;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 10px;
}

.terms-section p {
  color: var(--text-muted);
  font-size: 0.96rem;
  line-height: 1.75;
  margin-bottom: 10px;
}

.terms-section p:last-child {
  margin-bottom: 0;
}

.terms-section strong {
  color: var(--text);
  font-weight: 650;
}

@media (max-width: 768px) {
  .terms-page {
    padding: 40px 0 60px;
  }

  .terms-section {
    padding: 20px 0;
  }
}
</style>
