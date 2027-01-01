/* global __MURMUR_VERSION__, __MURMUR_DMG_MB__ */
import { guides } from "./guides";
import { beforeYouAsk, models, questions } from "./content";
import { downloadUrl, isOut, releasesUrl, windowsInstaller } from "./release";
import { recentReleases } from "./releases";
import { chapters, film, length } from "./launch";

// What search engines and AI assistants read about each page: its title and description, the address it should be
// known by, link previews, and structured data (schema.org JSON-LD) saying what Murmur is. Used only at build time,
// by scripts/prerender.mjs, which writes it into each page's <head>.

const repoUrl = "https://github.com/shubhamsWEB/murmur-app";
const authorUrl = "https://shubhamsweb.netlify.app/";
const authorGithub = "https://github.com/shubhamsWEB";
// Without GitHub at build time the version falls back to 0.1.0; then the newest line in releases.js.
const version = __MURMUR_VERSION__ && __MURMUR_VERSION__ !== "0.1.0" ? __MURMUR_VERSION__ : recentReleases[0][0];
const dmgMB = __MURMUR_DMG_MB__;
// Every full release carries the Windows installer too.
const windowsDownloadUrl = `${releasesUrl}/latest/download/${windowsInstaller}`;

export const home = {
  path: "/",
  title: "Murmur: free voice typing & AI meeting notes, Mac & Windows",
  description: "Free, open-source voice assistant for Mac and Windows: Murmur types what you say in any app, does jobs across your apps, and takes meeting notes with live answers.",
  shareTitle: "Murmur: say it, and it’s typed. Free, for Mac and Windows",
  shareDescription: `A free, open-source voice assistant that types what you say, takes your meeting notes and does whole jobs across your apps. ${isOut("1.14") ? "New in 1.14: it reads its answers to you, and changes its settings when you ask." : isOut("1.13") ? "New in 1.13: it finds the right button when there are many, and does web jobs in the background." : "New in 1.11: reminders, and jobs it does at the time you set."}`,
  shareImageAlt: "“Say it, and it’s typed.” on speckled paper, torn open on a painted marsh at dawn, with Murmur’s coral bird.",
};

// Everything in words: the page for whoever searches for what Murmur does rather than for Murmur (Features.jsx).
export const everything = {
  path: "/features/",
  nav: "Everything it does",
  title: "Everything Murmur does: features, models, shortcuts & FAQ",
  description: "Every feature of Murmur, the free voice assistant for Mac and Windows: dictation, replies, meeting notes, memory, reminders, its models, shortcuts and answers.",
};

const escape = (text) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const json = (data) => JSON.stringify(data).replace(/</g, "\\u003c");

// The app itself, described the same way on every page.
function app(site) {
  return {
    "@type": "SoftwareApplication",
    "@id": `${site}/#app`,
    name: "Murmur",
    alternateName: ["Murmur voice assistant", "Murmur dictation", "Murmur meeting notes"],
    description: "A free, open-source voice assistant for Mac and Windows. Hold a key and talk: it types in any app, cleans up what you said, answers questions about your screen, finds your files, carries out whole jobs across your apps and remembers your work. In meetings it takes notes and drafts live answers beside the call. Its speech models run on your own computer.",
    url: `${site}/`,
    applicationCategory: "UtilitiesApplication",
    applicationSubCategory: "Voice typing and dictation",
    operatingSystem: "macOS 14 or later on Apple silicon; Windows 10 and 11 (64-bit)",
    softwareVersion: version,
    downloadUrl: [downloadUrl, windowsDownloadUrl],
    releaseNotes: releasesUrl,
    ...(dmgMB ? { fileSize: `${dmgMB} MB` } : {}),
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    isAccessibleForFree: true,
    license: "https://opensource.org/licenses/MIT",
    image: `${site}/og.png`,
    screenshot: `${site}/media/murmur-film.jpg`,
    author: { "@id": `${site}/#author` },
    publisher: { "@id": `${site}/#author` },
    sameAs: [repoUrl],
    featureList: [
      "Voice typing (dictation) in any app",
      "AI meeting notes for Zoom, Microsoft Teams and Google Meet, with no bot joining the call",
      "Live answers to questions during meetings",
      "Meeting panel kept out of screen sharing (on macOS 15 and later some apps can still show it)",
      "On-device speech recognition with NVIDIA Parakeet",
      "Hinglish voice typing, in English letters",
      "English and 25 European languages",
      "Optional AI cleanup of filler words and corrections",
      "Voice commands for apps, settings, media and volume",
      "Answers questions about what is on your screen",
      "File search by what is inside files and photos",
      "Carries out multi-step tasks across apps and the web",
      "Reminders and scheduled tasks by voice (Mac)",
      "Hands-free Live mode, with answers beside what you asked about (Mac)",
      ...(isOut("1.14") ? ["Reads its answers out loud, in English on the device", "Changes its own settings when you ask"] : []),
      "A private memory of people, promises and plans (Mac)",
      "Memory for Claude Code, Cursor and other AI tools over MCP (Mac)",
      "Works offline once models are downloaded",
      "No account needed",
    ],
  };
}

const author = (site) => ({ "@type": "Person", "@id": `${site}/#author`, name: "Shubham Agrawal", url: authorUrl, sameAs: [authorUrl, authorGithub] });

const website = (site) => ({
  "@type": "WebSite",
  "@id": `${site}/#website`,
  url: `${site}/`,
  name: "Murmur",
  alternateName: ["Murmur voice assistant", "usemurmur.org", "usemurmur.live"],
  inLanguage: "en",
  publisher: { "@id": `${site}/#author` },
});

const faqPage = (url, items) => ({
  "@type": "FAQPage",
  "@id": `${url}#faq`,
  mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

// The launch film, on its own page: Google indexes a video only where it's the page's main content. Its chapters
// are Clips, so a search result can link straight to one (?t= starts the film there).
function filmVideo(site, url) {
  return {
    "@type": "VideoObject",
    "@id": `${url}#film`,
    name: film.name,
    description: film.description,
    thumbnailUrl: [`${site}/media/murmur-film.jpg`, `${site}/og.png`],
    uploadDate: film.uploaded,
    duration: length.iso,
    contentUrl: `${site}/media/murmur-film.mp4`,
    embedUrl: url,
    inLanguage: "en",
    isFamilyFriendly: true,
    // The same film on YouTube, when it is there.
    ...(film.youtube ? { sameAs: [film.youtube] } : {}),
    author: { "@id": `${site}/#author` },
    about: { "@id": `${site}/#app` },
    hasPart: chapters.map(([start, end, title]) => ({
      "@type": "Clip",
      name: title,
      startOffset: Math.floor(start),
      endOffset: Math.ceil(end),
      url: `${url}?t=${Math.floor(start)}`,
    })),
  };
}

// The film's entry in sitemap.xml, so Google finds the video file and its thumbnail directly.
export function filmSitemapEntry(site) {
  const x = (text) => escape(text).replace(/'/g, "&apos;");
  return [
    `  <url>`,
    `    <loc>${site}${film.path}</loc>`,
    `    <video:video>`,
    `      <video:thumbnail_loc>${site}/media/murmur-film.jpg</video:thumbnail_loc>`,
    `      <video:title>${x(film.name)}</video:title>`,
    `      <video:description>${x(film.description)}</video:description>`,
    `      <video:content_loc>${site}/media/murmur-film.mp4</video:content_loc>`,
    `      <video:duration>${film.duration}</video:duration>`,
    `      <video:publication_date>${film.uploaded}</video:publication_date>`,
    `      <video:family_friendly>yes</video:family_friendly>`,
    `    </video:video>`,
    `  </url>`,
  ];
}

// Everything between <!--seo--> and <!--/seo--> in index.html, for one page.
export function headFor(path, { site, built = new Date() }) {
  const isFilm = path === film.path;
  const isEverything = path === everything.path;
  const everyQuestion = () => questions(dmgMB ? `${dmgMB} MB` : null, null);
  const guide = isFilm ? { ...film, nav: "The film" } : isEverything ? { ...everything, faq: everyQuestion() } : guides.find((g) => g.path === path);
  const url = `${site}${path}`;
  const page = guide ?? home;
  const modified = built.toISOString().slice(0, 10);
  const shareTitle = guide ? guide.title : home.shareTitle;
  const shareDescription = guide ? guide.description : home.shareDescription;

  const graph = [website(site), author(site), app(site)];
  if (guide) {
    graph.push(
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: guide.title,
        description: guide.description,
        inLanguage: "en",
        isPartOf: { "@id": `${site}/#website` },
        about: { "@id": `${site}/#app` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        primaryImageOfPage: isFilm ? `${site}/media/murmur-film.jpg` : `${site}/og.png`,
        ...(isFilm ? { video: { "@id": `${url}#film` } } : {}),
        dateModified: modified,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Murmur", item: `${site}/` },
          { "@type": "ListItem", position: 2, name: guide.nav, item: url },
        ],
      },
      isFilm ? filmVideo(site, url) : faqPage(url, guide.faq),
    );
  } else {
    graph.push(
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: home.title,
        description: home.description,
        inLanguage: "en",
        isPartOf: { "@id": `${site}/#website` },
        about: { "@id": `${site}/#app` },
        primaryImageOfPage: `${site}/og.png`,
        dateModified: modified,
      },
      faqPage(url, beforeYouAsk),
    );
  }

  return [
    `<title>${escape(page.title)}</title>`,
    `<meta name="description" content="${escape(page.description)}" />`,
    `<link rel="canonical" href="${escape(url)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`,
    `<meta name="author" content="Shubham Agrawal" />`,
    `<meta property="og:type" content="${isFilm ? "video.other" : "website"}" />`,
    `<meta property="og:site_name" content="Murmur" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:title" content="${escape(shareTitle)}" />`,
    `<meta property="og:description" content="${escape(shareDescription)}" />`,
    `<meta property="og:url" content="${escape(url)}" />`,
    `<meta property="og:image" content="${site}/og.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escape(home.shareImageAlt)}" />`,
    // The home page's starling, which is there from the start.
    ...(guide ? [] : [`<link rel="preload" as="image" href="${import.meta.env.BASE_URL}art/starling/bird-idle.webp" type="image/webp" />`]),
    ...(guide && !isFilm ? [] : [
      `<meta property="og:video" content="${site}/media/murmur-film.mp4" />`,
      `<meta property="og:video:type" content="video/mp4" />`,
      `<meta property="og:video:width" content="1920" />`,
      `<meta property="og:video:height" content="1080" />`,
    ]),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escape(shareTitle)}" />`,
    `<meta name="twitter:description" content="${escape(shareDescription)}" />`,
    `<meta name="twitter:image" content="${site}/og.png" />`,
    `<script type="application/ld+json">${json({ "@context": "https://schema.org", "@graph": graph })}</script>`,
  ].join("\n    ");
}

// The head for the page GitHub Pages shows for an address that doesn't exist: not to be indexed.
export function notFoundHead() {
  return [
    `<title>Page not found | Murmur</title>`,
    `<meta name="robots" content="noindex" />`,
  ].join("\n    ");
}

// /llms.txt: a plain summary of Murmur and its pages, for AI assistants and coding agents (llmstxt.org).
export function llmsText(site) {
  const lines = [
    "# Murmur",
    "",
    "> Murmur (usemurmur.org) is a free, open-source voice assistant for Mac and Windows. Hold a key and talk: it types what you say in any app (voice typing, dictation), cleans up dictation, answers questions about your screen, finds files by what's in them and carries out multi-step jobs across apps and the web. It takes AI meeting notes on Zoom, Teams and Meet calls with live answers you can read out, with no bot joining the call. On a Mac it keeps a private memory of your work. Its speech models run on your own computer.",
    "",
    "Not to be confused with other apps called Murmur: this one is by Shubham Agrawal (https://shubhamsweb.netlify.app/), source at https://github.com/shubhamsWEB/murmur-app. Murmur was accepted into the Sarvam Startup Program (https://www.sarvam.ai/startup-program) in December 2026.",
    "",
    "## Facts",
    "",
    "- Price: free. No account needed, no subscription, no word limit. Open source under the MIT licence.",
    "- Murmur Cloud (optional): runs commands, Live mode and meeting notes on larger models, free up to a monthly allowance, with an email sign-in. It gets the command and the screen text it needs; since 1.13, also a picture of a window that can't be read as text, unless the user keeps pictures on the Mac (Commands & AI, Screenshots go to). Never Murmur's memory.",
    `- Reminders and scheduled tasks (Mac, ${isOut("1.11") ? "since" : "coming in"} 1.11): "remind me in 20 minutes" or "every weekday at 9, open my dashboard", listed on the Scheduled page and kept on the Mac.`,
    "- Live mode (Mac): hands-free commands with a small bird, its mascot, that shows listening, thinking, working, waiting, done or failed. Results are left on the screen: two things opened side by side, differences marked, and a small table.",
    `- Voice (Mac and Windows, ${isOut("1.14") ? "since" : "coming in"} 1.14): reads its answers out loud. English is made on the computer by a voice inside the app, offline; Hindi and Hinglish use Sarvam's voice with the user's own Sarvam key. On a Mac for Live, every command or never; on Windows a switch, off at first. Settings can be changed by asking ("don't speak from now on", "turn on grammar fixing").`,
    "- Platforms: macOS 14 or later on Apple silicon (M1 or later); 64-bit Windows 10 and 11.",
    `- Latest version: ${version}. The Mac app is signed and notarized by Apple and updates itself; the Windows installer isn't code-signed yet.`,
    "- Shortcut: hold fn on a Mac (or Right Option / Right Command), or Ctrl + Windows key on a PC, and talk. Double-tap for hands-free.",
    "- Languages: English, Hinglish (Hindi and English mixed, typed in English letters) and 25 European languages on the device. Hindi and 20 more Indian languages with the user's own Sarvam key.",
    "- Meeting notes (Mac and Windows, since 1.8): listens to the call and the microphone on Zoom, Microsoft Teams, Google Meet, Slack huddles, Webex, Discord and WhatsApp calls; writes a transcript and notes (decisions, action items, details); drafts an answer when someone asks the user a question, or on a key (Control-Option-Return on a Mac, Ctrl+Alt+Enter on Windows); can answer about what's on the shared screen; saves notes and transcript to Documents > Murmur Meetings. No bot joins the call.",
    "- Kept out of screen sharing: Murmur's windows ask to be left out of shared screens and recordings, unless the user turns that off. On Windows that works; on macOS 15 and later some apps can still show them, so Murmur checks when a meeting starts and tells the user. People in a meeting should be told that notes are being taken.",
    "- Privacy: by default speech is transcribed on the device; audio is held in memory only while it's transcribed. Works offline once models are downloaded. Cloud models are used only if the user chooses them: Murmur Cloud, or Claude, OpenAI or Sarvam with their own key; audio is sent only if they pick Sarvam's or OpenAI's speech model.",
    `- Models: ${models.map(([job, name]) => `${name} for ${job.toLowerCase()}`).join("; ")}.`,
    "- Windows has dictation, AI cleanup, voice commands, file search, meeting notes, keeping its windows out of screen sharing, and (since 1.9.11) reading the window in front, clicking by a control's words, browser tabs by name, and screenshots saved as files with private text covered; sending messages, reminders, Live mode and memory are Mac-only for now.",
    "- Compared with Wispr Flow (free up to 2,000 words a week, Pro $15 a month, cloud transcription, closed source, as listed in November 2026): Murmur is free with no limit, on-device and open source, but has no phone app.",
    "- Compared with meeting assistants, prices as listed on their own sites in November 2026: Cluely (Pro $19.99 a month; Mac and iPhone), Otter (Pro $16.99 a month; a notetaker usually joins the call), Granola (Business $14 a user a month), Fireflies (Pro $10 a seat a month billed yearly), Fathom (Premium $20 a month) and Final Round AI (live copilot from $25 a month). Murmur is free and open source, runs on Mac and Windows, joins no call as a bot, and keeps notes as files on the user's computer. With Murmur a model on the computer costs nothing, Murmur Cloud is free up to a monthly allowance, and any other cloud AI is paid for with the user's own key.",
    "",
    "## Pages",
    "",
    `- [Murmur, the voice assistant](${site}/): try what Murmur does, right on the page, with the app's own key.`,
    `- [Everything Murmur does](${site}${everything.path}): every feature, with the models, privacy, shortcuts, releases and all the questions.`,
    `- [The film](${site}${film.path}): ${film.description}${film.youtube ? ` Also on YouTube: ${film.youtube}` : ""}`,
    ...guides.map((g) => `- [${g.nav}](${site}${g.path}): ${g.description}`),
    "",
    "## Download",
    "",
    `- [Murmur for Mac (DMG)](${downloadUrl})`,
    `- [Murmur for Windows (installer)](${windowsDownloadUrl})`,
    `- [Every release, with notes and checksums](${releasesUrl})`,
    "",
    "## Source",
    "",
    `- [The app, Mac and Windows](${repoUrl})`,
    "- [This website](https://github.com/shubhamsWEB/murmur)",
    "",
  ];
  return lines.join("\n");
}
