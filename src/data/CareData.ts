// Copy for the care services pages (/care, /care/wordpress, /care/php) and the podcast page.
// Source: "Rocketjones.com Updates: Care Services and Podcast" doc.
//
// Values still awaiting a decision are collected in PENDING below so they can be
// filled in without touching page layouts. Until then the pages fall back to
// "quote" wording instead of showing bracketed placeholders.

export const PENDING = {
  // Prices: launch with quote wording until the pilots finish (open decision, due Dec 7).
  wordpressPlanPrices: null as null | { essentials: string; plus: string; priority: string },
  phpRescueStartingAt: null as null | string, // e.g. '$4,500'
  phpRescueWeeks: null as null | string, // e.g. '2 to 4 weeks'
  phpCarePlanStartingAt: null as null | string, // e.g. '$250/month'
  // Contract terms (open decision): 'month to month' or '12-month term'. FAQ entry hidden until set.
  contractTerms: null as null | string,
  // Podcast name (open decision). Shown on /podcast once set.
  podcastName: null as null | string,
  // Show the PHP 8.2 deadline banner (Wave 1 only, swap for evergreen copy in January).
  showPhpDeadlineBanner: true,
};

export type Faq = { q: string; a: string };
export type Feature = { title: string; body: string };

export const careBand = {
  title: 'Your website and apps, looked after.',
  body: "Most business software doesn't fail all at once. A plugin falls behind, a PHP version stops getting security fixes, and one day the site that runs your business becomes the easy target. We keep it safe, current and working, so you don't have to think about it.",
  offers: [
    {
      title: 'Website Care Plans',
      body: 'WordPress hosting, updates and security checks for one flat monthly rate.',
      button: 'See Care Plans',
      href: '/care/wordpress',
    },
    {
      title: 'PHP Rescue and App Care',
      body: "Don't rebuild it. Rescue it. We bring older PHP apps up to date for a fixed price, then keep them there.",
      button: 'Rescue My App',
      href: '/care/php',
    },
  ],
  smallLink: {
    text: "Not sure what you're running? Get a free website and PHP check.",
    href: '/check',
  },
};

export const wordpressPage = {
  hero: {
    title: 'Your website, looked after.',
    body: 'Your WordPress site works hard for your business. We keep it fast, secure and up to date, so it never becomes the thing you worry about.',
  },
  problem: {
    title: "Websites don't break all at once. They drift.",
    body: "A plugin misses an update. A theme stops being supported. The server falls a version behind. None of it looks urgent until someone finds the gap first, and today a lot of that searching is automated. Attackers use scripts that scan thousands of sites for known holes, and a compromised site often looks perfectly normal while it quietly runs someone else's code.",
  },
  features: [
    {
      title: 'Managed hosting on Kinsta',
      body: 'Fast, secure WordPress hosting with daily backups.',
    },
    {
      title: 'Updates, applied and checked',
      body: "WordPress core, plugins and themes, tested so an update doesn't break your site.",
    },
    {
      title: 'Security and performance checks',
      body: 'We look for weak spots and slowdowns before they cost you.',
    },
    {
      title: 'A real person to call',
      body: 'Plain-English answers from the Fort Collins team that looks after your site.',
    },
    {
      title: 'Fast response when news breaks',
      body: 'When a major vulnerability hits the headlines, we check every site we look after and patch what needs it.',
    },
  ] as Feature[],
  plans: {
    columns: ['Essentials', 'Plus', 'Priority'],
    rows: [
      {
        label: 'Best for',
        values: ['Brochure sites', 'Sites that generate leads or sales', 'Sites the business runs on'],
      },
      { label: 'Kinsta hosting and daily backups', values: ['Yes', 'Yes', 'Yes'] },
      { label: 'Core, plugin and theme updates', values: ['Monthly', 'Weekly', 'As released'] },
      {
        label: 'Security and performance check',
        values: ['Quarterly', 'Monthly', 'Monthly, with a written report'],
      },
      { label: 'Small content edits included', values: ['None', '1 hr/month', '2 hrs/month'] },
      { label: 'Accessibility check', values: ['No', 'Quarterly', 'Quarterly'] },
      {
        label: 'Support response',
        values: ['Next business day', 'Same business day', '24/7 emergency line'],
      },
    ],
    note: 'Moving from another host? Setup and migration are quoted up front, and most sites move with no downtime.',
  },
  steps: [
    {
      title: 'Free site check',
      body: 'We look at your WordPress version, plugins, PHP version and hosting, then send a plain-English summary.',
    },
    {
      title: 'Move and tune',
      body: 'We migrate the site to Kinsta, clean up anything out of date and set up monitoring.',
    },
    {
      title: 'Looked after',
      body: 'Updates, checks and support every month, for one flat rate.',
    },
  ] as Feature[],
  faq: [
    {
      q: 'Do I have to move my hosting?',
      a: "Plans include Kinsta hosting because it lets us keep sites fast and secure. If you have a reason to stay where you are, ask us and we'll talk it through.",
    },
    {
      q: 'Will updates break my site?',
      a: 'We test updates before and after they go live, and daily backups mean we can roll back quickly if anything looks wrong.',
    },
    {
      q: 'Are you a cybersecurity firm?',
      a: "No. We're the team that keeps your site maintained, patched and watched, which closes the most common doors. For deeper security needs, we work with security partners we trust.",
    },
  ] as Faq[],
  cta: {
    title: 'Not sure where your site stands?',
    body: 'Get a free site check. No obligation, no jargon.',
    button: 'Get My Free Site Check',
  },
};

export const phpPage = {
  deadlineBanner:
    "PHP 8.2 stops getting security fixes on December 31, 2026. Running 8.2 or older? Let's talk before it matters.",
  hero: {
    title: "Don't rebuild it. Rescue it.",
    body: "Your custom PHP app still does the job, but it's running on a version that no longer gets security fixes. You don't have to start over. We bring it up to date for a fixed price, then keep it there.",
  },
  problem: {
    title: "Old PHP doesn't stop working. It stops being protected.",
    body: "PHP gets a new version every year, and each one is supported for about four years. After that, no more security patches. The app keeps running like nothing changed, which is exactly why so many businesses are still on versions that went unsupported years ago. Until recently, the fix meant a long, expensive rewrite. It doesn't anymore.",
  },
  rescue: {
    caption: 'Step 1: Legacy PHP Rescue',
    title: 'A fixed price to get you current.',
    body: "We assess your app, then upgrade PHP and the pieces around it (framework, libraries and server) to supported versions. Our AI-assisted process moves fast, and every change is tested and reviewed by a senior developer before it goes live. You get a fixed quote before we start, so there's no open-ended rewrite bill.",
    items: [
      'Free assessment and a fixed-price quote',
      'PHP, framework and library upgrades',
      'Testing against the way your team actually uses the app',
      'A senior code review before launch',
      'A plain-English summary of what changed',
    ],
  },
  care: {
    caption: 'Step 2: PHP App Care',
    title: 'One small monthly plan to stay current.',
    body: 'PHP and the libraries around it release updates all year. Instead of saving it all up for one big, expensive upgrade every few years, we apply updates as they come.',
    items: [
      'PHP and framework version updates',
      'Library and dependency updates',
      'Server and operating system updates and hardening',
      'Regular code scans for known vulnerabilities',
      'Priority response when a major vulnerability hits the news',
    ],
  },
  why: "We've built and maintained custom software in Fort Collins for over 22 years, and many of the PHP apps we look after are ones we built. We know older code because we wrote a lot of it.",
  faq: [
    {
      q: 'Do you only work on apps you built?',
      a: "No. We rescue apps built by other developers too. The assessment tells us what we're working with.",
    },
    {
      q: 'Will my app look or work differently?',
      a: "The goal is that your team notices nothing except a faster, safer app. Any change you'd see is discussed with you first.",
    },
    {
      q: "What if my app isn't worth rescuing?",
      a: "We'll tell you. Sometimes a rebuild is the better call, and we'll explain why before you spend anything.",
    },
    {
      q: 'Is AI writing my code?',
      a: 'AI speeds up the repetitive upgrade work. Our developers direct it, test it and review every change, and nothing ships without that review.',
    },
  ] as Faq[],
  cta: {
    title: 'Find out where your app stands.',
    body: "Send us a URL and we'll tell you what PHP version you're likely running and what it would take to bring it current. Free, and no obligation.",
    button: 'Get My Free PHP Check',
  },
};

export const podcastComingSoon = {
  title: 'Coming January 2027.',
  body: 'Straight talk about technology for small business owners. Every other week, the Rocket Jones team picks one topic, from software updates to AI to cyber insurance, and explains what it means for your business and what to do about it. No jargon, no sales pitch, about 30 minutes.',
  notifyTitle: 'Get new episodes when they drop.',
  topicTitle: 'Got a tech question you want answered on the show?',
};
