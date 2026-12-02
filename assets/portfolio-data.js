// Content of the landing page (index.html). To add an app: add an entry to `apps`, put its icon at
// assets/<id>-icon.png and five screenshots at assets/shots/<id>-1.jpg … <id>-5.jpg.
window.SF = {
  maker: {
    name: "Michael Borison",
    role: "iOS & front-end developer",
    pitch: "I take an app from the first idea to the App Store: I define the user problem, design the experience, build it in Swift and SwiftUI with AI coding tools, localize it and ship it with in-app purchases.",
    looking: "I'm looking for a team to join.",
    facts: ["6 years of native iOS", "6 years of front-end web", "5 apps live on the App Store", "Canadian citizen"],
    linkedin: "https://www.linkedin.com/in/mraccoon",
    store: "https://apps.apple.com/us/developer/michael-borison/id1691245822",
    email: "contact.splatterflow@gmail.com",
    skills: [
      ["iOS", "Swift, SwiftUI, UIKit, Core Data, CloudKit, StoreKit 2, AVFoundation, Swift Charts"],
      ["Web", "JavaScript, TypeScript, React, Next.js, Angular, HTML, CSS"],
      ["Product", "User scenarios, UI design in Figma, onboarding and paywall flows, localization, App Review"]
    ],
    jobs: [
      ["2023 – now", "iOS Developer", "Splatterflow", "My own app studio. I work as the whole team, from the idea to support after release."],
      ["2020 – 2022", "iOS Developer", "Bow Shock Inc", "Sole iOS developer on a social video app for skateboarders. Built the entire app."],
      ["2016 – 2020", "Front-End Developer", "BidFox", "Websites and web apps for agency clients in React, Angular and JavaScript."],
      ["2014 – 2016", "Junior Front-End Developer", "Dowlatow", "Cross-browser web applications for agency clients."]
    ]
  },
  apps: [
    { id: "jobsnail", name: "JobSnail", platforms: ["iPhone", "Mac", "Web"], year: "2023", shots: 5,
      color: "#2f73d9", ink: "#ffffff", ground: "#1c4fa8",
      what: "A job application tracker for people in an active job search.",
      problem: "Applications, interview stages and documents end up scattered across spreadsheets and notes, and people lose track of where each one stands.",
      solution: "One place for every application, interview, resume and cover letter. A status chart shows the whole search at a glance, and stale applications expire on their own.",
      built: "SwiftUI apps for iPhone and Mac, Core Data with CloudKit sync to a web client and charts in Swift Charts.",
      result: "Live since 2023 on three platforms with one synced set of data. Localized into 15 languages.",
      tags: ["3 platforms", "CloudKit sync", "15 languages"],
      link: "https://apps.apple.com/us/app/job-search-tracker-jobsnail/id6449959070", privacy: "https://jobsnail.github.io/privacy.html" },
    { id: "dbmeter", name: "dB Meter", platforms: ["iPhone"], year: "2026", shots: 5,
      color: "#7bd63c", ink: "#0b1206", ground: "#0c0f0b",
      what: "A noise measurement tool for musicians, contractors, teachers and parents.",
      problem: "People need to know how loud a place really is, whether a venue, a workplace or a nursery, without buying a dedicated meter.",
      solution: "Point the phone at the sound and read the level on a clear analog gauge. Pro adds a spectrum analyzer, history and export of readings to PDF or CSV.",
      built: "Works fully offline. Free to use, with a one-time Pro purchase.",
      result: "Live since June 2026. Localized into 17 languages.",
      tags: ["Offline", "One-time Pro", "17 languages"],
      link: "https://apps.apple.com/us/app/db-meter-decibel-spl-spectrum/id6767850405", privacy: "dBMeter/privacy-policy.html" },
    { id: "practicekit", name: "Practice Kit", platforms: ["iPhone", "Mac"], year: "2026", shots: 5,
      color: "#58e6b4", ink: "#06130e", ground: "#17131f",
      what: "A metronome and tuner for musicians who practise every day.",
      problem: "Musicians trust physical gear: a metronome that keeps perfect time and a tuner they can read at a glance. Most apps that replace it are cluttered, and many charge a subscription for a tool you would buy once in a shop.",
      solution: "A metronome with presets, accents and a tempo trainer that keeps playing in the background, plus a tuner that confirms an in-tune string with a tap.",
      built: "Designed to look and feel like real studio gear. The metronome is free; the tuner and practice tools are a one-time Pro purchase.",
      result: "Live since October 2026 on iPhone and Mac. Localized into 17 languages.",
      tags: ["iPhone + Mac", "One-time Pro", "17 languages"],
      link: "https://apps.apple.com/us/app/practice-kit-metronome-tuner/id6817729976", privacy: "PracticeKit/privacy-policy.html" },
    { id: "thaw", name: "Thaw", platforms: ["iPhone"], year: "2026", shots: 5,
      color: "#eba63f", ink: "#1a1206", ground: "#16121b",
      what: "Conversation starters for people who find small talk hard.",
      problem: "Awkward silences with strangers, coworkers or on a date. Most icebreaker apps give one random question and leave you stuck again a moment later.",
      solution: "Pick who you are with and where. Thaw gives a first question, the follow-ups, and a line to change the subject, all on one screen.",
      built: "Works fully offline with no account, so nothing leaves the phone. Free, with a one-time Pro purchase.",
      result: "Live since November 2026. Localized into 17 languages.",
      tags: ["No account", "Offline", "17 languages"],
      link: "https://apps.apple.com/us/app/thaw-conversation-starters/id6827105990", privacy: "Thaw/privacy-policy.html" },
    { id: "slowdrip", name: "Slow Drip", platforms: ["iPhone"], year: "2026", shots: 5,
      color: "#cf6a2c", ink: "#ffffff", ground: "#f5eee4",
      what: "A caffeine tracker for people whose sleep suffers from late coffee.",
      problem: "An afternoon coffee is still in the body at midnight, and people cannot tell when their caffeine will be low enough to sleep.",
      solution: "Log a drink in one tap. A live curve shows the caffeine in your body now and the exact time you will be clear to sleep.",
      built: "No account needed. Widgets, a Live Activity and Apple Health. Free, with a one-time Pro purchase.",
      result: "Live since November 2026. Localized into 17 languages.",
      tags: ["Widgets", "Apple Health", "17 languages"],
      link: "https://apps.apple.com/us/app/slow-drip-caffeine-tracker/id6839618249", privacy: "SlowDrip/privacy-policy.html" }
  ]
};
// Theme: ?theme=dark|light wins (used for review renders), then the saved choice, then the system.
(function () {
  var q = new URLSearchParams(location.search).get("theme"), s = null;
  try { s = localStorage.getItem("sfTheme"); } catch (e) {}
  document.documentElement.dataset.theme = q || s || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  window.sfToggle = function () {
    var t = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem("sfTheme", t); } catch (e) {}
  };
})();
