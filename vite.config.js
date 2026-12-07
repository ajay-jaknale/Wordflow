import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import Sitemap from 'vite-plugin-sitemap'

export default defineConfig({
  plugins: [
    react(),
    Sitemap({
      hostname: 'https://www.getwordflow.com',
      dynamicRoutes: [
        '/',
        '/typing-test',
        '/word-counter',
        '/text-cleaner',
        '/remove-duplicate-lines',
        '/text-case-converter',
        '/text-diff-checker',
        '/reading-time-calculator',
        '/pdf-line-break-cleaner',
        '/social-media-character-counter',
        '/html-to-markdown',
        '/remove-line-breaks',
        '/find-and-replace',
        '/sort-lines',
        '/lorem-ipsum-generator',
        '/word-frequency-counter',
        '/readability-checker',
        '/speaking-time-calculator',
        '/fancy-text-generator',
        '/json-formatter',
        '/base64-encode-decode',
        '/uppercase-to-lowercase',
        '/title-case-converter',
        '/sentence-case-converter',
        '/twitter-character-counter',
        '/instagram-caption-counter',
        '/linkedin-post-character-counter',
        '/remove-extra-spaces',
        '/fix-pdf-copy-paste',
        '/sentence-counter',
        '/blog',
        '/blog/architecture-of-client-side-text-utilities',
        '/blog/mastering-manuscript-metrics-and-pacing',
        '/blog/typography-and-copywriting-constraints',
        '/blog/text-diffing-algorithms-version-control',
        '/blog/psychology-of-clean-writing-minimalism',
        '/about',
        '/privacy-policy',
        '/terms-of-use'
      ],
      outDir: 'dist',
    }),
  ],
})