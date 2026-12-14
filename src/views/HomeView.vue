<template>
  <div>
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-intro">
          <p class="eyebrow-pill">Free &amp; open source · Private by design</p>
          <h1>Read faster with visual reading guides</h1>
          <p class="hero-sub">
            Turn any non-DRM EPUB into a metaguided edition. Bold word anchors help your eyes glide across the
            page — with less re-reading and more focus.
          </p>
        </div>

        <div class="hero-points">
          <ul>
            <li>
              <span class="check-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"></path></svg>
              </span>
              Reduce eye regression and re-reading
            </li>
            <li>
              <span class="check-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"></path></svg>
              </span>
              Helpful for readers with dyslexia or ADHD
            </li>
            <li>
              <span class="check-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"></path></svg>
              </span>
              Works with Kindle, Kobo, Apple Books and more
            </li>
          </ul>
          <a href="#demo" class="text-link">See the difference ↓</a>
        </div>

        <EpubConverter />
      </div>
    </section>

    <section class="section demo-section" id="demo" aria-labelledby="demo-title">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow">See the difference</p>
          <h2 id="demo-title">A visual guide on every line</h2>
          <p class="section-sub">
            Metaguiding bolds the first part of each word, giving your eyes natural anchors to follow.
          </p>
        </div>

        <div class="demo-grid">
          <div class="demo-card">
            <div class="demo-toolbar">
              <span class="demo-label">{{ demoMode === 'normal' ? 'Normal' : 'Metaguided' }}</span>
              <div class="segmented" role="group" aria-label="Text style">
                <button
                  type="button"
                  class="seg-btn"
                  :class="{ active: demoMode === 'normal' }"
                  :aria-pressed="demoMode === 'normal'"
                  @click="demoMode = 'normal'"
                >
                  Normal
                </button>
                <button
                  type="button"
                  class="seg-btn"
                  :class="{ active: demoMode === 'guided' }"
                  :aria-pressed="demoMode === 'guided'"
                  @click="demoMode = 'guided'"
                >
                  Metaguided
                </button>
              </div>
            </div>

            <p v-if="demoMode === 'normal'" class="demo-text">
              The art of speed reading has fascinated researchers for decades. Traditional reading methods often
              result in regression, where readers unconsciously move their eyes backward to reread words.
            </p>

            <p v-else class="demo-text">
              <span class="mg"><b>Th</b>e</span> <span class="mg"><b>ar</b>t</span> <span class="mg"><b>o</b>f</span>
              <span class="mg"><b>spe</b>ed</span> <span class="mg"><b>read</b>ing</span> <span class="mg"><b>ha</b>s</span>
              <span class="mg"><b>fasc</b>inated</span> <span class="mg"><b>resea</b>rchers</span> <span class="mg"><b>fo</b>r</span>
              <span class="mg"><b>dec</b>ades</span>. <span class="mg"><b>Trad</b>itional</span>
              <span class="mg"><b>read</b>ing</span> <span class="mg"><b>meth</b>ods</span> <span class="mg"><b>oft</b>en</span>
              <span class="mg"><b>res</b>ult</span> <span class="mg"><b>i</b>n</span> <span class="mg"><b>regr</b>ession</span>,
              <span class="mg"><b>whe</b>re</span> <span class="mg"><b>read</b>ers</span> <span class="mg"><b>uncons</b>ciously</span>
              <span class="mg"><b>mo</b>ve</span> <span class="mg"><b>the</b>ir</span> <span class="mg"><b>ey</b>es</span>
              <span class="mg"><b>back</b>ward</span> <span class="mg"><b>to</b></span> <span class="mg"><b>re</b>read</span>
              <span class="mg"><b>wor</b>ds</span>.
            </p>

            <p class="demo-foot">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"></path>
                <circle cx="12" cy="12" r="4"></circle>
              </svg>
              Bold anchors reduce eye regression and help maintain focus while reading.
            </p>
          </div>

          <figure class="demo-figure">
            <img
              src="/img/ereader800.jpeg"
              width="800"
              height="407"
              alt="E-reader displaying metaguided text"
              loading="lazy"
            />
            <figcaption>Works on the e-reader you already own.</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="section why-section" id="why" aria-labelledby="why-title">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow">Why Intellireading</p>
          <h2 id="why-title">Built for focused, comfortable reading</h2>
          <p class="section-sub">One simple tool, no account, no uploads, no limits.</p>
        </div>

        <div class="benefits-grid">
          <article class="benefit-card">
            <span class="benefit-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                <path d="m9 12 2 2 4-4"></path>
              </svg>
            </span>
            <h3>Private by design</h3>
            <p>Everything runs in your browser. Your books never leave your device.</p>
          </article>

          <article class="benefit-card">
            <span class="benefit-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </span>
            <h3>Free &amp; open source</h3>
            <p>Unlimited conversions with no account, no subscription and no catch.</p>
          </article>

          <article class="benefit-card">
            <span class="benefit-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="9"></circle>
                <circle cx="12" cy="12" r="4"></circle>
                <circle cx="12" cy="12" r="1"></circle>
              </svg>
            </span>
            <h3>Made for focus</h3>
            <p>Helpful for readers with dyslexia or ADHD, or anyone who wants to stay on track.</p>
          </article>

          <article class="benefit-card">
            <span class="benefit-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="4" width="18" height="14" rx="2"></rect>
                <path d="M8 21h8M12 18v3"></path>
              </svg>
            </span>
            <h3>Works everywhere</h3>
            <p>Standard EPUB output works on Kindle, Kobo, Apple Books and other readers.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section calibre-section" id="calibre" aria-labelledby="calibre-title">
      <div class="container">
        <div class="calibre-panel">
          <div>
            <p class="eyebrow">Calibre users</p>
            <h2 id="calibre-title">Metaguide books straight from your library</h2>
            <p class="section-sub">
              Free plugins that add visual guides automatically when you manage your library or send books to
              Kobo.
            </p>
          </div>

          <div class="calibre-links">
            <a
              class="calibre-card"
              href="https://go.hugobatista.com/gh/intellireading-calibre-plugins"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span class="calibre-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                </svg>
              </span>
              <span>
                <strong>Epub Metaguider</strong>
                <small>Add metaguiding to Calibre's toolbar and context menu</small>
              </span>
              <span class="calibre-arrow" aria-hidden="true">→</span>
            </a>

            <a
              class="calibre-card"
              href="https://go.hugobatista.com/gh/intellireading-calibre-plugins"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span class="calibre-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z"></path>
                </svg>
              </span>
              <span>
                <strong>KoboTouch Driver</strong>
                <small>Automatically metaguide books sent to your Kobo</small>
              </span>
              <span class="calibre-arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <section class="section faq-section" id="faq" aria-labelledby="faq-title">
      <div class="container">
        <div class="faq-head">
          <p class="eyebrow">FAQ</p>
          <h2 id="faq-title">Frequently asked questions</h2>
          <p class="section-sub">About Metaguiding, privacy and supported e-readers.</p>
        </div>

        <div class="faq-list">
          <details v-for="(faq, index) in faqs" :key="faq.question" class="faq-item" :open="index === 0">
            <summary>
              {{ faq.question }}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>
            </summary>
            <div class="faq-answer">
              <p>{{ faq.answer }}</p>
            </div>
          </details>
        </div>
      </div>
    </section>

    <section class="section support-section" id="support" aria-labelledby="support-title">
      <div class="container">
        <div class="support-panel">
          <div class="support-copy">
            <span class="support-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path>
              </svg>
            </span>
            <div>
              <p class="eyebrow">Keep Intellireading free</p>
              <h2 id="support-title">Support our mission</h2>
              <p class="support-text">
                Intellireading is free, open source and ad-free. If it helps you read with more focus, your support
                keeps these tools accessible to everyone.
              </p>
            </div>
          </div>
          <div class="support-action">
            <a
              class="btn btn-support"
              href="https://go.hugobatista.com/donate-intellireading"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path>
              </svg>
              Support our mission
            </a>
            <span class="support-note">One-time or recurring · Every contribution helps</span>
          </div>
        </div>
      </div>
    </section>

    <section class="section cta-section">
      <div class="container">
        <div class="cta-panel">
          <h2>Ready to read with less effort?</h2>
          <p>Transform your first book in seconds. Free, private and unlimited.</p>
          <RouterLink to="/#upload" class="btn btn-light">Process your EPUB</RouterLink>
          <p class="cta-note">Free · No account · Processed locally in your browser</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useHead } from '@unhead/vue'
import EpubConverter from '../components/EpubConverter.vue'
import { pageHead, SITE_URL, SOCIAL_IMAGE } from '../seo'

const demoMode = ref('guided')

const faqs = [
  {
    question: 'What is Metaguiding?',
    answer:
      'Metaguiding is a visual reading technique similar to bionic reading. It bolds the first portion of each word to create visual anchors that guide your eyes along the text, reducing re-reading and helping you stay focused.',
  },
  {
    question: 'Is my book uploaded anywhere?',
    answer:
      'No. The conversion runs locally in your browser using WebAssembly. Your EPUB is never sent to our servers and the processed file is downloaded directly to your device.',
  },
  {
    question: 'Does it help with dyslexia or ADHD?',
    answer:
      'Many readers with dyslexia or ADHD find visual guides helpful for maintaining focus and reducing line skipping. Results vary from person to person, and Metaguiding is a reading aid rather than a medical treatment.',
  },
  {
    question: 'Does it work on Kindle and Kobo?',
    answer:
      'Yes. The output is a standard EPUB, so it works with any device or app that reads EPUB files, including Kindle (via Send to Kindle or Calibre), Kobo, Apple Books and Google Play Books. Calibre plugins are also available for Kobo users.',
  },
  {
    question: 'Is it really free?',
    answer:
      'Yes. Intellireading is free and open source, with no account, subscriptions or conversion limits. Donations are optional and help keep the project running.',
  },
  {
    question: 'Do DRM-protected books work?',
    answer: 'No. Intellireading only processes non-DRM EPUB and KEPUB files. DRM-protected books cannot be converted.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Intellireading',
      url: SITE_URL,
      logo: SOCIAL_IMAGE,
      description:
        'Free EPUB processing service using Metaguiding technology to improve reading focus and speed, with support for dyslexia and ADHD.',
      sameAs: [
        'https://go.hugobatista.com/gh/intellireading-www',
        'https://go.hugobatista.com/gh/intellireading-calibre-plugins',
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}/#software`,
      name: 'Intellireading',
      description:
        'Turn any non-DRM EPUB into a metaguided edition with visual reading guides. Processed locally in your browser.',
      url: SITE_URL,
      image: SOCIAL_IMAGE,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Web browser',
      isAccessibleForFree: true,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
        url: SITE_URL,
      },
      provider: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ],
}

useHead(
  pageHead({
    title: 'Speed Reading & Visual Reading Guides for Dyslexia & ADHD | Intellireading',
    description:
      'Turn any non-DRM EPUB into a metaguided edition with visual reading guides. Free, private and processed in your browser. Helpful for dyslexia and ADHD.',
    path: '/',
    schema,
  }),
)
</script>
