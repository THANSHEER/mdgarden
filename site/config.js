// mdgarden GitHub Pages configuration (brief2motion dust engine)
export const cfg = {
  colors: {
    paper: '#f4efe6',
    'paper-2': '#fffaf2',
    ink: '#1d1b18',
    accent: '#15803d',
  },

  assemble: {
    targets: [
      { type: 'text', text: 'mdgarden', fill: 0.52 },
    ],
    offsetX: 0.16,
    offsetY: 0.14,
    assembleOnLoad: true,
    points: { desktop: 60000, mobile: 25000 },
    seed: 7,
    seconds: 3.0,
  },
  flight: {
    trigger: 'scroll',
    at: 0.45,
    duration: 1.2,
    section: '#hero',
    path: 'M -60 470 C 220 380, 380 120, 620 200 S 900 420, 1080 90',
  },
  scroll: { length: 240 },

  page: {
    brand: 'mdgarden',
    title: 'mdgarden · Turn Markdown notes into a fast digital garden',
    description: 'Turn a folder of Markdown files or an Obsidian vault into a fast, framework-free static website with search, backlinks, tags, and an interactive graph.',
    nav: {
      links: [
        { label: 'Features', href: '#story' },
        { label: 'Details', href: '#details' },
        { label: 'Docs', href: 'docs/index.html' },
        { label: 'Changelog', href: 'changelog.html' },
        { label: 'Privacy', href: 'privacy.html' },
      ],
      cta: { label: 'GitHub', href: 'https://github.com/THANSHEER/mdgarden' },
    },
    hero: {
      kicker: 'Markdown CLI · v0.7.0',
      headline: 'Turn your notes into a garden.',
      subline: 'Point mdgarden at an Obsidian vault or any folder of Markdown files. Get search, backlinks, tags, an interactive graph, math, and dark mode — with zero runtime framework.',
      ctas: [
        { label: 'Open Live Docs', href: 'docs/index.html' },
        { label: 'View Releases', href: 'https://github.com/THANSHEER/mdgarden/releases' },
      ],
      alt: 'Particles forming the word mdgarden',
    },
    chaptersId: 'story',
    chapters: [
      {
        kicker: 'Obsidian-Flavored Markdown',
        title: 'Write naturally. Publish everything cleanly.',
        body: 'Supports [[wikilinks]], ![[embeds]], callouts, footnotes, task lists, KaTeX math, Shiki syntax highlighting, and lazy-loaded Mermaid diagrams right out of your vault.',
        colour: '#15803d',
      },
      {
        kicker: 'Built-In Discovery',
        title: 'Search, backlinks, and graph — zero server.',
        body: 'Generates an offline MiniSearch index, folder explorer, breadcrumbs, tag pages, recent notes, RSS feed, and an interactive note graph with no backend required.',
        colour: '#0f766e',
      },
      {
        kicker: 'Zero Framework Runtime',
        title: 'Small static output you can host anywhere.',
        body: 'No React, no hydration, no bloated runtime. Ship plain HTML, CSS, and minimal vanilla JS to GitHub Pages or any static host in milliseconds.',
        colour: '#b45309',
      },
    ],
    details: {
      id: 'details',
      kicker: 'By design',
      title: 'Built for fast, durable gardens',
      items: [
        { value: 'Zero Framework', label: 'Plain HTML, CSS & minimal vanilla JS' },
        { value: '5 Built-In Themes', label: 'default, forest, rose, nord & ink presets' },
        { value: 'SEO & Feeds', label: 'RSS, XML & HTML sitemaps, Open Graph cards' },
        { value: 'MIT Licensed', label: 'Install via npm, Homebrew, or standalone binary' },
      ],
    },
    process: {
      id: 'process',
      kicker: 'Get started',
      title: 'Three steps from vault to web',
      steps: [
        { title: 'Install mdgarden', body: 'Run npm install -g mdgarden, brew install THANSHEER/tap/mdgarden, or grab a standalone binary from GitHub Releases.' },
        { title: 'Initialize & customize', body: 'Run mdgarden init in your notes folder to pick a theme, site metadata, and features with the interactive setup wizard.' },
        { title: 'Build or publish', body: 'Run mdgarden build to emit static HTML, mdgarden serve for live reload, or mdgarden publish --target github for GitHub Pages.' },
      ],
    },
    cta: {
      id: 'start',
      kicker: 'Live Documentation',
      title: 'See mdgarden rendering its own docs.',
      body: 'The documentation site is built directly from the repository sample vault using mdgarden itself — complete with search, graph, and backlinks.',
      button: { label: 'Open Live Docs', href: 'docs/index.html' },
    },
    footer: {
      text: 'MIT License · Maintained by Mohammed Thanseer',
      links: [
        { label: 'Docs', href: 'docs/index.html' },
        { label: 'Changelog', href: 'changelog.html' },
        { label: 'Privacy', href: 'privacy.html' },
        { label: 'Report an Issue', href: 'https://github.com/THANSHEER/mdgarden/issues/new' },
      ],
      credit: '',
    },
  },
};
