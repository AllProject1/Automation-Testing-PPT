import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  X,
  Maximize2,
  Minimize2,
  Menu,
} from "lucide-react";

const SLIDES = [
  {
    id: 1,
    title: "Automation Testing",
    subtitle: "Why Modern Software Needs Automation",
    type: "title",
    accent: "#22d3ee",
    content: {
      presenter: "Aman Bharati",
      role: "QA Intern",
      date: "June 2026",
      intro:
        "",
    },
    notes:
      'Good morning/afternoon everyone! My name is [Your Name], and I\'m currently a QA Intern at [Company]. Today I\'ll be presenting on Automation Testing — a topic I\'ve been learning a lot about recently. I\'ll keep things simple and practical. Feel free to ask questions at the end! Start with: "Raise your hand if you\'ve ever used an app that crashed or showed the wrong data…" — that\'s exactly why we need testing.',
    keyTakeaway: "Testing is the safety net of modern software.",
  },
  {
    id: 2,
    title: "What is Software Testing?",
    type: "content",
    accent: "#818cf8",
    content: {
      definition:
        "Software testing is the process of checking whether an application works correctly — the way it was intended to.",
      purpose: [
        "Find bugs before users do",
        "Ensure features work as expected",
        "Protect business reputation",
        "Build confidence in releases",
      ],
      examples: [
        {
          icon: "🍕",
          app: "Food Delivery App",
          test: "Does the order button work? Is the delivery address saved correctly?",
        },
        {
          icon: "🏦",
          app: "Banking App",
          test: "Is the balance shown correctly? Does money transfer go through safely?",
        },
        {
          icon: "🛒",
          app: "Shopping Website",
          test: "Can you add items to cart? Does the checkout process complete without errors?",
        },
      ],
    },
    notes:
      "Think of testing like a quality check before a product ships. Just like a car factory tests brakes before the car leaves the factory, software teams test features before they reach users. Mention: 'Every app you use daily has been tested many times before you touched it.' Pause after each example and ask the audience: 'Can you think of a time an app didn't work properly?'",
    keyTakeaway: "Testing ensures software works the way users expect it to.",
  },
  {
    id: 3,
    title: "Why Do We Need Testing?",
    subtitle: "The Knight Capital Disaster — 2012",
    type: "story",
    accent: "#f43f5e",
    content: {
      story: {
        what: "Knight Capital Group deployed new trading software on August 1, 2012. A bug caused the system to automatically buy and sell stocks — uncontrollably.",
        impact: "$440 Million lost in just 45 minutes",
        how: "The company nearly went bankrupt. It was acquired shortly after.",
      },
      timeline: [
        { time: "9:30 AM", event: "Stock market opens, new software activates" },
        { time: "9:31 AM", event: "Incorrect buy/sell orders flood the market" },
        { time: "9:58 AM", event: "Team realizes something is very wrong" },
        {
          time: "10:15 AM",
          event: "$440M in losses — system finally shut down",
        },
      ],
      lessons: [
        "Even large companies make costly software mistakes",
        "Untested code can cause catastrophic failures",
        "Proper validation before deployment is critical",
      ],
      quote: "One software defect can cost millions of dollars.",
    },
    notes:
      "This is a true story — not fiction. Knight Capital was one of the biggest trading firms on Wall Street. In less than an hour, a single software bug wiped out their company. This is the most dramatic example of why testing isn't optional. You don't need to understand stock trading to understand: a bug cost $440 million in 45 minutes. Let that sink in with the audience.",
    keyTakeaway: "Software bugs have real-world consequences — sometimes devastating ones.",
  },
  {
    id: 4,
    title: "Manual Testing",
    subtitle: "The Human Approach to Quality",
    type: "content",
    accent: "#fb923c",
    content: {
      definition:
        "Manual testing is when a human tester personally clicks through an application to find bugs — no scripts, no automation.",
      example: {
        scenario: "Testing a Login Page — Manually",
        steps: [
          "Open the browser and go to the login page",
          "Enter a valid username and password",
          "Click the Login button",
          "Check if you land on the dashboard",
          "Try wrong password — see if an error appears",
          "Try empty fields — check validation messages",
        ],
      },
      pros: ["Easy to start — no coding needed", "Catches visual/UI issues", "Good for exploratory testing"],
      cons: [
        "Very time-consuming for large apps",
        "Repetitive and boring for testers",
        "Human errors can cause missed bugs",
        "Can't run 24/7",
      ],
    },
    notes:
      "Manual testing is where most QA beginners start. It's valuable because humans can observe things scripts might miss — like 'this button looks off' or 'this text is hard to read.' But imagine testing 500 features before every release — manually. That's hours and hours of repetitive work. This is exactly why automation was invented.",
    keyTakeaway: "Manual testing is important but becomes a bottleneck as software grows.",
  },
  {
    id: 5,
    title: "What is Automation Testing?",
    subtitle: "Teaching the Computer to Test for You",
    type: "comparison",
    accent: "#22d3ee",
    content: {
      definition:
        "Automation testing uses scripts and tools to automatically run test cases — without a human clicking through the app each time.",
      example: {
        title: "Automated Login Test — What the Script Does",
        steps: [
          { step: "1. Open browser", code: 'driver.get("https://app.example.com")' },
          { step: "2. Find username field", code: 'driver.findElement("username").sendKeys("testuser")' },
          { step: "3. Enter password", code: 'driver.findElement("password").sendKeys("pass123")' },
          { step: "4. Click login", code: 'driver.findElement("loginBtn").click()' },
          { step: "5. Verify result", code: 'assert dashboard.isDisplayed() == True' },
        ],
      },
      comparison: [
        { aspect: "Speed", manual: "Minutes per test", auto: "Seconds per test" },
        { aspect: "Repetition", manual: "Tiring for humans", auto: "Runs endlessly" },
        { aspect: "Accuracy", manual: "Can miss things", auto: "Consistent every time" },
        { aspect: "Cost", manual: "High over time", auto: "Low after setup" },
      ],
    },
    notes:
      "Think of automation like a robot that does the same job as a manual tester — but much faster and without getting tired. Once you write a test script, you can run it thousands of times. The code example is simplified — the point is to show that a script can simulate exactly what a human tester would do, step by step.",
    keyTakeaway: "Automation replaces repetitive manual tasks with reliable, fast scripts.",
  },
  {
    id: 6,
    title: "Why Companies Use Automation Testing",
    subtitle: "The Business Case for Going Automated",
    type: "benefits",
    accent: "#34d399",
    content: {
      benefits: [
        {
          icon: "⚡",
          title: "Faster Execution",
          desc: "Run 1000 tests in minutes instead of days",
          example: "Login, cart, checkout — all tested simultaneously",
        },
        {
          icon: "♻️",
          title: "Reusability",
          desc: "Write once, run forever across every release",
          example: "Same login test reused across 50 releases",
        },
        {
          icon: "🎯",
          title: "Better Accuracy",
          desc: "No human errors — same result every single time",
          example: "Payment test always validates the exact amount",
        },
        {
          icon: "📊",
          title: "More Coverage",
          desc: "Test hundreds of scenarios at once",
          example: "50 browsers, 30 devices — all tested together",
        },
        {
          icon: "⏰",
          title: "Time Savings",
          desc: "Teams save thousands of hours per year",
          example: "QAs focus on creative testing, not repetition",
        },
      ],
      stats: [
        { label: "Faster test execution", value: "10x" },
        { label: "Reduction in manual effort", value: "70%" },
        { label: "More test coverage", value: "3x" },
        { label: "Fewer production bugs", value: "40%" },
      ],
    },
    notes:
      "Companies that adopt automation typically release features much faster and with better quality. Amazon, Google, and Netflix run millions of automated tests every single day. When you automate, your QA team can stop doing boring repetitive work and start doing more interesting exploratory testing, where human creativity actually adds value.",
    keyTakeaway: "Automation saves time, reduces errors, and lets teams ship faster.",
  },
  {
    id: 7,
    title: "Popular Automation Testing Tools",
    subtitle: "Tools Every QA Engineer Should Know",
    type: "tools",
    accent: "#a78bfa",
    content: {
      tools: [
        {
          name: "Selenium",
          logo: "🔬",
          tagline: "The OG of web automation",
          what: "An open-source framework for automating web browsers",
          usedFor: "Testing web applications across Chrome, Firefox, Edge",
          languages: ["Java", "Python", "JavaScript"],
          bestFor: "Enterprise web apps, large teams",
          color: "#43b02a",
        },
        {
          name: "Playwright",
          logo: "🎭",
          tagline: "Modern, fast, reliable",
          what: "A newer Microsoft tool for testing modern web apps",
          usedFor: "End-to-end testing with powerful built-in features",
          languages: ["JavaScript", "Python", "Java", "C#"],
          bestFor: "Modern single-page apps, speed",
          color: "#2ead33",
        },
        {
          name: "Cypress",
          logo: "🌲",
          tagline: "Developer-first testing",
          what: "A JavaScript-based testing tool that runs in the browser",
          usedFor: "Frontend testing with real-time visual feedback",
          languages: ["JavaScript", "TypeScript"],
          bestFor: "Frontend developers, React/Vue apps",
          color: "#69d3a7",
        },
        {
          name: "Appium",
          logo: "📱",
          tagline: "Mobile app testing",
          what: "An open-source tool specifically for mobile app automation",
          usedFor: "Testing iOS and Android mobile applications",
          languages: ["Java", "Python", "JavaScript"],
          bestFor: "Mobile apps — iOS & Android",
          color: "#662d91",
        },
      ],
    },
    notes:
      "You don't need to master all of these as an intern. Start with one — most teams prefer Selenium or Playwright for web testing. Cypress is great because it shows you visually what the test is doing in real time, which makes learning easier. Appium is for mobile — you'd use this if your company has an iOS or Android app. The best tool is the one your team uses.",
    keyTakeaway: "Start with one tool — Selenium or Playwright are great entry points.",
  },
  {
    id: 8,
    title: "How Automation Testing Works",
    subtitle: "From Script to Report — Step by Step",
    type: "workflow",
    accent: "#f59e0b",
    content: {
      workflow: [
        {
          step: 1,
          icon: "🌐",
          title: "Open Website",
          desc: "Script launches the browser and navigates to the application URL",
          code: 'browser.open("https://app.example.com/login")',
        },
        {
          step: 2,
          icon: "✏️",
          title: "Enter Data",
          desc: "Script locates form fields and types in the test credentials",
          code: 'form.fill({ user: "testuser", pass: "pass123" })',
        },
        {
          step: 3,
          icon: "👆",
          title: "Click Button",
          desc: "Script simulates a mouse click on the Login button",
          code: 'button("Login").click()',
        },
        {
          step: 4,
          icon: "✅",
          title: "Verify Result",
          desc: "Script checks if the dashboard loaded — PASS or FAIL",
          code: 'expect(page.title).toBe("Dashboard")',
        },
        {
          step: 5,
          icon: "📄",
          title: "Generate Report",
          desc: "A detailed report is created showing which tests passed or failed",
          code: "report.generate({ format: 'HTML', email: true })",
        },
      ],
    },
    notes:
      "Think of the test script as a recipe. Each step in the recipe tells the computer exactly what to do. The computer follows the recipe precisely — every single time. At the end, it either says 'PASS' (everything worked) or 'FAIL' (something went wrong). The report tells the team exactly which step failed and why, so developers can fix it quickly.",
    keyTakeaway: "A test script is a set of instructions the computer follows automatically.",
  },
  {
    id: 9,
    title: "Automation in Modern Development",
    subtitle: "How Automation Fits Into How Teams Work Today",
    type: "pipeline",
    accent: "#06b6d4",
    content: {
      pipeline: [
        {
          icon: "👨‍💻",
          label: "Developer",
          desc: "Writes new feature code",
          color: "#818cf8",
        },
        {
          icon: "📝",
          label: "Code Change",
          desc: "Pushes code to repository",
          color: "#a78bfa",
        },
        {
          icon: "🤖",
          label: "Automated Tests",
          desc: "Tests run automatically — no human needed",
          color: "#22d3ee",
        },
        {
          icon: "✅",
          label: "Tests Pass",
          desc: "Code is approved for deployment",
          color: "#34d399",
        },
        {
          icon: "🚀",
          label: "Deployment",
          desc: "Feature goes live for users",
          color: "#f59e0b",
        },
      ],
      tools: [
        {
          name: "Jenkins",
          desc: "An open-source server that automatically runs your tests whenever code is pushed",
          icon: "🔧",
        },
        {
          name: "GitHub Actions",
          desc: "Built into GitHub — automatically runs tests on every pull request",
          icon: "⚙️",
        },
      ],
      benefit:
        "Teams can release new features multiple times per day — because automated tests give them confidence that nothing is broken.",
    },
    notes:
      "This is called CI/CD — Continuous Integration and Continuous Deployment. You don't need to memorize that term, but the idea is simple: every time a developer pushes code, a robot runs all the tests automatically. If tests pass — ship it. If tests fail — fix it before users see the problem. Companies like Netflix deploy code thousands of times per day using this approach.",
    keyTakeaway: "Automation enables teams to ship faster without sacrificing quality.",
  },
  {
    id: 10,
    title: "The Future is Automated",
    subtitle: "Where Testing is Heading — and Your Career",
    type: "future",
    accent: "#f472b6",
    content: {
      future: [
        {
          icon: "🧠",
          title: "AI-Powered Testing",
          desc: "AI tools can now generate test cases automatically by analyzing your application — no manual scripting needed.",
        },
        {
          icon: "🔧",
          title: "Self-Healing Tests",
          desc: "Smart tests that automatically update themselves when the UI changes — no more broken tests after redesigns.",
        },
        {
          icon: "📝",
          title: "AI Test Generation",
          desc: "Describe a feature in plain English and AI writes the test script for you.",
        },
      ],
      careers: [
        { role: "Manual Tester", desc: "Entry-level, great starting point", level: 1 },
        { role: "Automation Tester", desc: "Scripts & frameworks, growing demand", level: 2 },
        { role: "SDET", desc: "Software Dev in Test — blends dev & QA", level: 3 },
        { role: "QA Engineer", desc: "Full testing strategy & leadership", level: 4 },
      ],
      takeaways: [
        "Software testing is essential — bugs cost real money",
        "Manual testing has limits — automation overcomes them",
        "Automation tools like Selenium & Playwright are industry standards",
        "Automation enables faster, more reliable software delivery",
        "The QA field is growing — AI makes it even more exciting",
      ],
    },
    notes:
      "The QA field is not going away — it is evolving. AI is becoming a tool that helps QA engineers work smarter, not a replacement for them. The best automation testers in the future will be those who understand both testing principles AND how to work alongside AI tools. This is an exciting time to be entering this field. End with: 'Thank you so much for your time! I am happy to take any questions.'",
    keyTakeaway: "The future of QA is human creativity + automation — a powerful combination.",
  },
  {
    id: 11,
    title: "Thank You",
    subtitle: "Questions & Discussion",
    type: "thankyou",
    accent: "#22d3ee",
    content: {
      presenter: "Aman Bharati",
      role: "QA Intern",
      questions: [
        "What is the difference between manual and automation testing?",
        "Which automation tool is best for beginners?",
        "How long does it take to learn automation testing?",
        "Can automation testing replace manual testing completely?",
        "What programming language should I learn for automation?",
      ],
      contact: "Feel free to connect and ask anything!",
    },
    notes:
      "Thank the audience warmly. Pause and make eye contact. Ask if anyone has questions. If no one asks immediately, you can prompt with: 'One question I often get is — can automation replace manual testing completely?' That usually gets the conversation going.",
    keyTakeaway: "Every expert was once a beginner. The best time to start is now.",
  },
];

function SlideTitle({ slide }: { slide: (typeof SLIDES)[0] }) {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center px-16 py-12">
      <div className="mb-6">
        <span
          className="inline-block px-4 py-1.5 rounded-full text-xs font-mono tracking-widest uppercase"
          style={{ background: "rgba(34,211,238,0.12)", color: "#22d3ee" }}
        >
          Automation Testing · June 2026
        </span>
      </div>
      <h1
        className="text-6xl font-extrabold mb-4 leading-none"
        style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          background: "linear-gradient(135deg, #e8edf5 0%, #22d3ee 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        {slide.title}
      </h1>
      <p className="text-2xl text-slate-400 mb-10 font-light" style={{ fontFamily: "'DM Sans', sans-serif" }}>
        {slide.subtitle}
      </p>
      <div className="flex items-center gap-8 mt-4">
        <div className="text-center">
          <p className="text-lg font-semibold text-white">{(slide.content as any).presenter}</p>
          <p className="text-sm text-slate-400">{(slide.content as any).role}</p>
        </div>
        <div className="w-px h-10 bg-slate-600" />
        <div className="text-center">
          <p className="text-sm text-slate-400">{(slide.content as any).date}</p>
        </div>
      </div>
    </div>
  );
}

function SlideContent({ slide }: { slide: (typeof SLIDES)[0] }) {
  const c = slide.content as any;
  return (
    <div className="h-full flex flex-col px-14 py-10 overflow-hidden">
      <h2
        className="text-3xl font-bold mb-1"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: slide.accent }}
      >
        {slide.title}
      </h2>
      <p className="text-slate-400 text-sm mb-7" style={{ fontFamily: "'DM Sans', sans-serif" }}>
        {slide.subtitle}
      </p>
      <div className="grid grid-cols-2 gap-6 flex-1 min-h-0">
        <div className="flex flex-col gap-4">
          <div
            className="rounded-xl p-5"
            style={{ background: "rgba(34,211,238,0.06)", border: "1px solid rgba(34,211,238,0.12)" }}
          >
            <p className="text-xs uppercase tracking-widest font-mono mb-3" style={{ color: slide.accent }}>
              Definition
            </p>
            <p className="text-slate-300 text-sm leading-relaxed">{c.definition}</p>
          </div>
          <div
            className="rounded-xl p-5"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <p className="text-xs uppercase tracking-widest font-mono mb-3 text-slate-500">Why It Matters</p>
            <ul className="space-y-2">
              {c.purpose?.map((p: string, i: number) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                  <span style={{ color: slide.accent }} className="mt-0.5">
                    ▸
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <p className="text-xs uppercase tracking-widest font-mono text-slate-500">Real-World Examples</p>
          {c.examples?.map((ex: any, i: number) => (
            <div
              key={i}
              className="rounded-xl p-4 flex items-start gap-3"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <span className="text-2xl">{ex.icon}</span>
              <div>
                <p className="font-semibold text-white text-sm">{ex.app}</p>
                <p className="text-slate-400 text-xs mt-1">{ex.test}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SlideStory({ slide }: { slide: (typeof SLIDES)[0] }) {
  const c = slide.content as any;
  return (
    <div className="h-full flex flex-col px-14 py-10 overflow-hidden">
      <h2
        className="text-3xl font-bold mb-1"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: slide.accent }}
      >
        {slide.title}
      </h2>
      <p className="text-slate-400 text-sm mb-6">{slide.subtitle}</p>
      <div className="grid grid-cols-5 gap-5 flex-1 min-h-0">
        <div className="col-span-3 flex flex-col gap-4">
          <div
            className="rounded-xl p-5 flex-1"
            style={{ background: "rgba(244,63,94,0.08)", border: "1px solid rgba(244,63,94,0.2)" }}
          >
            <p className="text-xs uppercase tracking-widest font-mono text-red-400 mb-3">What Happened</p>
            <p className="text-slate-300 text-sm leading-relaxed mb-4">{c.story.what}</p>
            <div
              className="rounded-lg p-4 text-center"
              style={{ background: "rgba(244,63,94,0.15)" }}
            >
              <p className="text-3xl font-extrabold text-red-400" style={{ fontFamily: "'Plus Jakarta Sans'" }}>
                {c.story.impact}
              </p>
            </div>
          </div>
          <div
            className="rounded-xl p-5"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <p className="text-xs uppercase tracking-widest font-mono text-slate-500 mb-3">Lessons Learned</p>
            <ul className="space-y-2">
              {c.lessons.map((l: string, i: number) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                  <span className="text-red-400 mt-0.5">▸</span>
                  {l}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="col-span-2 flex flex-col gap-3">
          <p className="text-xs uppercase tracking-widest font-mono text-slate-500">Timeline</p>
          {c.timeline.map((t: any, i: number) => (
            <div key={i} className="flex gap-3 items-start">
              <div className="flex flex-col items-center">
                <div
                  className="w-2 h-2 rounded-full mt-1 shrink-0"
                  style={{ background: i === 3 ? "#f43f5e" : "#6b7fa3" }}
                />
                {i < c.timeline.length - 1 && <div className="w-px flex-1 bg-slate-700 mt-1 mb-1" />}
              </div>
              <div className="pb-3">
                <p className="text-xs font-mono" style={{ color: slide.accent }}>
                  {t.time}
                </p>
                <p className="text-xs text-slate-300 mt-0.5">{t.event}</p>
              </div>
            </div>
          ))}
          <div
            className="rounded-xl p-4 mt-auto"
            style={{ background: "rgba(244,63,94,0.1)", border: "1px solid rgba(244,63,94,0.25)" }}
          >
            <p className="text-sm font-semibold text-red-300 italic">"{c.quote}"</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SlideManual({ slide }: { slide: (typeof SLIDES)[0] }) {
  const c = slide.content as any;
  return (
    <div className="h-full flex flex-col px-14 py-10 overflow-hidden">
      <h2
        className="text-3xl font-bold mb-1"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: slide.accent }}
      >
        {slide.title}
      </h2>
      <p className="text-slate-400 text-sm mb-6">{slide.subtitle}</p>
      <div className="grid grid-cols-5 gap-5 flex-1 min-h-0">
        <div className="col-span-3 flex flex-col gap-4">
          <div
            className="rounded-xl p-5"
            style={{ background: "rgba(251,146,60,0.07)", border: "1px solid rgba(251,146,60,0.18)" }}
          >
            <p className="text-xs uppercase tracking-widest font-mono mb-2" style={{ color: slide.accent }}>
              Definition
            </p>
            <p className="text-slate-300 text-sm">{c.definition}</p>
          </div>
          <div
            className="rounded-xl p-5 flex-1"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <p className="text-xs uppercase tracking-widest font-mono text-slate-500 mb-3">
              Example: {c.example.scenario}
            </p>
            <ol className="space-y-1.5">
              {c.example.steps.map((s: string, i: number) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                  <span
                    className="text-xs font-mono w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                    style={{ background: "rgba(251,146,60,0.2)", color: slide.accent }}
                  >
                    {i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="col-span-2 flex flex-col gap-4">
          <div
            className="rounded-xl p-5"
            style={{ background: "rgba(52,211,153,0.07)", border: "1px solid rgba(52,211,153,0.18)" }}
          >
            <p className="text-xs uppercase tracking-widest font-mono text-green-400 mb-3">✓ Advantages</p>
            <ul className="space-y-2">
              {c.pros.map((p: string, i: number) => (
                <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                  <span className="text-green-400">+</span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div
            className="rounded-xl p-5"
            style={{ background: "rgba(244,63,94,0.07)", border: "1px solid rgba(244,63,94,0.18)" }}
          >
            <p className="text-xs uppercase tracking-widest font-mono text-red-400 mb-3">✗ Challenges</p>
            <ul className="space-y-2">
              {c.cons.map((p: string, i: number) => (
                <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                  <span className="text-red-400">−</span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function SlideComparison({ slide }: { slide: (typeof SLIDES)[0] }) {
  const c = slide.content as any;
  return (
    <div className="h-full flex flex-col px-14 py-10 overflow-hidden">
      <h2
        className="text-3xl font-bold mb-1"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: slide.accent }}
      >
        {slide.title}
      </h2>
      <p className="text-slate-400 text-sm mb-6">{slide.subtitle}</p>
      <div className="grid grid-cols-5 gap-5 flex-1 min-h-0">
        <div className="col-span-2 flex flex-col gap-3">
          <div
            className="rounded-xl p-4"
            style={{ background: "rgba(34,211,238,0.06)", border: "1px solid rgba(34,211,238,0.15)" }}
          >
            <p className="text-xs uppercase tracking-widest font-mono text-cyan-400 mb-2">Definition</p>
            <p className="text-slate-300 text-sm leading-relaxed">{c.definition}</p>
          </div>
          <div
            className="rounded-xl p-4 flex-1"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <p className="text-xs uppercase tracking-widest font-mono text-slate-500 mb-3">
              {c.example.title}
            </p>
            <ul className="space-y-2">
              {c.example.steps.map((s: any, i: number) => (
                <li key={i}>
                  <p className="text-xs text-slate-400">{s.step}</p>
                  <code
                    className="text-xs block rounded px-2 py-1 mt-1"
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      background: "rgba(34,211,238,0.08)",
                      color: "#22d3ee",
                    }}
                  >
                    {s.code}
                  </code>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="col-span-3 flex flex-col">
          <p className="text-xs uppercase tracking-widest font-mono text-slate-500 mb-3">
            Manual vs Automation
          </p>
          <div
            className="rounded-xl overflow-hidden flex-1"
            style={{ border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <div
              className="grid grid-cols-3 px-4 py-2.5"
              style={{ background: "rgba(255,255,255,0.05)" }}
            >
              <p className="text-xs font-mono text-slate-500 uppercase tracking-widest">Aspect</p>
              <p className="text-xs font-mono text-orange-400 uppercase tracking-widest">Manual</p>
              <p className="text-xs font-mono text-cyan-400 uppercase tracking-widest">Automated</p>
            </div>
            {c.comparison.map((row: any, i: number) => (
              <div
                key={i}
                className="grid grid-cols-3 px-4 py-3"
                style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}
              >
                <p className="text-sm font-medium text-white">{row.aspect}</p>
                <p className="text-sm text-orange-300">{row.manual}</p>
                <p className="text-sm text-cyan-300">{row.auto}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SlideBenefits({ slide }: { slide: (typeof SLIDES)[0] }) {
  const c = slide.content as any;
  return (
    <div className="h-full flex flex-col px-14 py-10 overflow-hidden">
      <h2
        className="text-3xl font-bold mb-1"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: slide.accent }}
      >
        {slide.title}
      </h2>
      <p className="text-slate-400 text-sm mb-6">{slide.subtitle}</p>
      <div className="grid grid-cols-3 gap-4 mb-4">
        {c.benefits.slice(0, 3).map((b: any, i: number) => (
          <div
            key={i}
            className="rounded-xl p-4"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <p className="text-xl mb-2">{b.icon}</p>
            <p className="font-semibold text-white text-sm mb-1">{b.title}</p>
            <p className="text-slate-400 text-xs mb-2">{b.desc}</p>
            <p
              className="text-xs rounded px-2 py-1"
              style={{ background: "rgba(52,211,153,0.08)", color: "#34d399" }}
            >
              {b.example}
            </p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-4 gap-4 flex-1">
        {c.benefits.slice(3).map((b: any, i: number) => (
          <div
            key={i}
            className="rounded-xl p-4"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <p className="text-xl mb-2">{b.icon}</p>
            <p className="font-semibold text-white text-sm mb-1">{b.title}</p>
            <p className="text-slate-400 text-xs">{b.desc}</p>
          </div>
        ))}
        {c.stats.map((s: any, i: number) => (
          <div
            key={i + 2}
            className="rounded-xl p-4 flex flex-col items-center justify-center text-center"
            style={{ background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.2)" }}
          >
            <p
              className="text-3xl font-extrabold mb-1"
              style={{ color: slide.accent, fontFamily: "'Plus Jakarta Sans'" }}
            >
              {s.value}
            </p>
            <p className="text-xs text-slate-400">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SlideTools({ slide }: { slide: (typeof SLIDES)[0] }) {
  const c = slide.content as any;
  return (
    <div className="h-full flex flex-col px-14 py-10 overflow-hidden">
      <h2
        className="text-3xl font-bold mb-1"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: slide.accent }}
      >
        {slide.title}
      </h2>
      <p className="text-slate-400 text-sm mb-6">{slide.subtitle}</p>
      <div className="grid grid-cols-2 gap-4 flex-1 min-h-0">
        {c.tools.map((t: any, i: number) => (
          <div
            key={i}
            className="rounded-xl p-5 flex flex-col gap-2"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl">{t.logo}</span>
              <div>
                <p className="font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans'" }}>
                  {t.name}
                </p>
                <p className="text-xs text-slate-500">{t.tagline}</p>
              </div>
            </div>
            <p className="text-slate-300 text-sm">{t.what}</p>
            <p
              className="text-xs rounded px-3 py-1.5"
              style={{ background: "rgba(167,139,250,0.1)", color: "#a78bfa" }}
            >
              📌 {t.usedFor}
            </p>
            <div className="flex items-center justify-between mt-auto">
              <div className="flex gap-1.5">
                {t.languages.map((l: string) => (
                  <span
                    key={l}
                    className="text-xs rounded px-2 py-0.5 font-mono"
                    style={{ background: "rgba(255,255,255,0.06)", color: "#6b7fa3" }}
                  >
                    {l}
                  </span>
                ))}
              </div>
              <span className="text-xs text-slate-500">{t.bestFor}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SlideWorkflow({ slide }: { slide: (typeof SLIDES)[0] }) {
  const c = slide.content as any;
  return (
    <div className="h-full flex flex-col px-14 py-10 overflow-hidden">
      <h2
        className="text-3xl font-bold mb-1"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: slide.accent }}
      >
        {slide.title}
      </h2>
      <p className="text-slate-400 text-sm mb-6">{slide.subtitle}</p>
      <div className="flex flex-col gap-3 flex-1 justify-between">
        {c.workflow.map((w: any, i: number) => (
          <div key={i} className="flex items-start gap-4">
            <div className="flex flex-col items-center">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
                style={{ background: "rgba(245,158,11,0.12)", border: "1px solid rgba(245,158,11,0.25)" }}
              >
                {w.icon}
              </div>
              {i < c.workflow.length - 1 && (
                <div
                  className="w-px flex-1 mt-1"
                  style={{ background: "rgba(245,158,11,0.2)", minHeight: "12px" }}
                />
              )}
            </div>
            <div
              className="flex-1 rounded-xl p-4 flex items-start justify-between gap-4"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <div>
                <p className="font-semibold text-white text-sm">{w.title}</p>
                <p className="text-slate-400 text-xs mt-0.5">{w.desc}</p>
              </div>
              <code
                className="text-xs rounded-lg px-3 py-2 shrink-0 whitespace-nowrap"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  background: "rgba(245,158,11,0.08)",
                  color: "#f59e0b",
                }}
              >
                {w.code}
              </code>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SlidePipeline({ slide }: { slide: (typeof SLIDES)[0] }) {
  const c = slide.content as any;
  return (
    <div className="h-full flex flex-col px-14 py-10 overflow-hidden">
      <h2
        className="text-3xl font-bold mb-1"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: slide.accent }}
      >
        {slide.title}
      </h2>
      <p className="text-slate-400 text-sm mb-5">{slide.subtitle}</p>
      <div className="flex items-center gap-2 mb-6">
        {c.pipeline.map((p: any, i: number) => (
          <div key={i} className="flex items-center gap-2 flex-1">
            <div className="flex-1">
              <div
                className="rounded-xl p-4 text-center"
                style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${p.color}22` }}
              >
                <p className="text-2xl mb-2">{p.icon}</p>
                <p className="font-semibold text-white text-sm">{p.label}</p>
                <p className="text-slate-400 text-xs mt-1">{p.desc}</p>
              </div>
            </div>
            {i < c.pipeline.length - 1 && (
              <div
                className="text-slate-600 text-lg shrink-0"
                style={{ fontFamily: "'JetBrains Mono'" }}
              >
                →
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-4 flex-1">
        {c.tools.map((t: any, i: number) => (
          <div
            key={i}
            className="rounded-xl p-5 flex items-start gap-4"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <span className="text-3xl">{t.icon}</span>
            <div>
              <p className="font-bold text-white">{t.name}</p>
              <p className="text-slate-400 text-sm mt-1">{t.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <div
        className="rounded-xl p-4 mt-4"
        style={{ background: "rgba(6,182,212,0.08)", border: "1px solid rgba(6,182,212,0.2)" }}
      >
        <p className="text-sm text-cyan-300">{c.benefit}</p>
      </div>
    </div>
  );
}

function SlideFuture({ slide }: { slide: (typeof SLIDES)[0] }) {
  const c = slide.content as any;
  return (
    <div className="h-full flex flex-col px-14 py-10 overflow-hidden">
      <h2
        className="text-3xl font-bold mb-1"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: slide.accent }}
      >
        {slide.title}
      </h2>
      <p className="text-slate-400 text-sm mb-5">{slide.subtitle}</p>
      <div className="grid grid-cols-5 gap-5 flex-1 min-h-0">
        <div className="col-span-3 flex flex-col gap-4">
          <div className="grid grid-cols-3 gap-3">
            {c.future.map((f: any, i: number) => (
              <div
                key={i}
                className="rounded-xl p-4"
                style={{ background: "rgba(244,114,182,0.07)", border: "1px solid rgba(244,114,182,0.18)" }}
              >
                <p className="text-2xl mb-2">{f.icon}</p>
                <p className="font-semibold text-white text-sm mb-1">{f.title}</p>
                <p className="text-slate-400 text-xs">{f.desc}</p>
              </div>
            ))}
          </div>
          <div
            className="rounded-xl p-5 flex-1"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <p className="text-xs uppercase tracking-widest font-mono text-slate-500 mb-3">
              Key Takeaways
            </p>
            <ul className="space-y-2">
              {c.takeaways.map((t: string, i: number) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                  <span style={{ color: slide.accent }}>✓</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="col-span-2 flex flex-col gap-3">
          <p className="text-xs uppercase tracking-widest font-mono text-slate-500">Career Paths</p>
          {c.careers.map((career: any, i: number) => (
            <div
              key={i}
              className="rounded-xl p-4 flex items-center gap-4"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                style={{ background: "rgba(244,114,182,0.15)", color: slide.accent }}
              >
                {career.level}
              </div>
              <div>
                <p className="font-semibold text-white text-sm">{career.role}</p>
                <p className="text-slate-400 text-xs">{career.desc}</p>
              </div>
            </div>
          ))}
          <div
            className="rounded-xl p-5 mt-auto text-center"
            style={{ background: "rgba(244,114,182,0.1)", border: "1px solid rgba(244,114,182,0.25)" }}
          >
            <p className="text-2xl mb-2">🙏</p>
            <p className="font-bold text-white">Thank You!</p>
            <p className="text-slate-400 text-sm mt-1">Questions?</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SlideThankyou({ slide }: { slide: (typeof SLIDES)[0] }) {
  const c = slide.content as any;
  return (
    <div className="h-full flex flex-col items-center justify-center px-16 py-12 text-center relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, rgba(34,211,238,0.12) 0%, transparent 65%)",
        }}
      />
      <div className="relative z-10 flex flex-col items-center">
        <p className="text-7xl mb-6">🙏</p>
        <h1
          className="text-7xl font-extrabold mb-3 leading-none"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            background: "linear-gradient(135deg, #e8edf5 0%, #22d3ee 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Thank You!
        </h1>
        <p className="text-xl text-slate-400 mb-2" style={{ fontFamily: "'DM Sans', sans-serif" }}>
          {slide.subtitle}
        </p>
        <div className="flex items-center gap-3 mt-4 mb-10">
          <p className="text-lg font-semibold text-white">{c.presenter}</p>
          <span className="text-slate-600">·</span>
          <p className="text-slate-400">{c.role}</p>
        </div>
        <div
          className="rounded-2xl p-6 max-w-2xl w-full text-left"
          style={{ background: "rgba(34,211,238,0.06)", border: "1px solid rgba(34,211,238,0.15)" }}
        >
          <p className="text-xs uppercase tracking-widest font-mono text-cyan-500 mb-4">
            Common Questions
          </p>
          <ul className="space-y-2.5">
            {c.questions.map((q: string, i: number) => (
              <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                <span
                  className="text-xs font-mono w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                  style={{ background: "rgba(34,211,238,0.15)", color: "#22d3ee" }}
                >
                  {i + 1}
                </span>
                {q}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function SlideRenderer({ slide }: { slide: (typeof SLIDES)[0] }) {
  switch (slide.type) {
    case "title":
      return <SlideTitle slide={slide} />;
    case "story":
      return <SlideStory slide={slide} />;
    case "comparison":
      return <SlideComparison slide={slide} />;
    case "benefits":
      return <SlideBenefits slide={slide} />;
    case "tools":
      return <SlideTools slide={slide} />;
    case "workflow":
      return <SlideWorkflow slide={slide} />;
    case "pipeline":
      return <SlidePipeline slide={slide} />;
    case "future":
      return <SlideFuture slide={slide} />;
    case "thankyou":
      return <SlideThankyou slide={slide} />;
    case "content":
      if (slide.id === 4) return <SlideManual slide={slide} />;
      return <SlideContent slide={slide} />;
    default:
      return <SlideContent slide={slide} />;
  }
}

export default function App() {
  const [current, setCurrent] = useState(0);
  const [showNotes, setShowNotes] = useState(false);
  const [showNav, setShowNav] = useState(true);
  const [direction, setDirection] = useState(1);

  const go = useCallback(
    (next: number) => {
      if (next < 0 || next >= SLIDES.length) return;
      setDirection(next > current ? 1 : -1);
      setCurrent(next);
    },
    [current]
  );

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") go(current + 1);
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") go(current - 1);
      if (e.key === "n" || e.key === "N") setShowNotes((p) => !p);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [current, go]);

  const slide = SLIDES[current];

  return (
    <div
      className="w-full h-screen flex flex-col overflow-hidden select-none"
      style={{ fontFamily: "'DM Sans', sans-serif", background: "#080c14" }}
    >
      {/* Top bar */}
      <div
        className="flex items-center justify-between px-5 py-2.5 shrink-0"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", background: "#0b0f1a" }}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowNav((p) => !p)}
            className="p-1.5 rounded-lg transition-colors"
            style={{ color: "#6b7fa3" }}
          >
            <Menu size={16} />
          </button>
          <span
            className="text-xs font-mono"
            style={{ color: "#6b7fa3" }}
          >
            Automation Testing
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowNotes((p) => !p)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-colors"
            style={{
              background: showNotes ? "rgba(34,211,238,0.15)" : "rgba(255,255,255,0.05)",
              color: showNotes ? "#22d3ee" : "#6b7fa3",
              border: showNotes ? "1px solid rgba(34,211,238,0.3)" : "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <MessageSquare size={13} />
            Speaker Notes
            <span className="opacity-50 font-mono">[N]</span>
          </button>
          <span
            className="text-xs font-mono px-2 py-1 rounded"
            style={{ background: "rgba(255,255,255,0.05)", color: "#6b7fa3" }}
          >
            {current + 1} / {SLIDES.length}
          </span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-0.5 w-full" style={{ background: "rgba(255,255,255,0.05)" }}>
        <motion.div
          className="h-full"
          style={{ background: slide.accent }}
          animate={{ width: `${((current + 1) / SLIDES.length) * 100}%` }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Slide nav panel */}
        <AnimatePresence initial={false}>
          {showNav && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 176, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden shrink-0"
              style={{ borderRight: "1px solid rgba(255,255,255,0.06)", background: "#0b0f1a" }}
            >
              <div className="w-44 h-full flex flex-col overflow-y-auto py-3 gap-1.5 px-2">
                {SLIDES.map((s, i) => (
                  <button
                    key={s.id}
                    onClick={() => go(i)}
                    className="text-left rounded-lg px-3 py-2.5 transition-all w-full"
                    style={{
                      background: i === current ? "rgba(34,211,238,0.1)" : "transparent",
                      border: i === current ? "1px solid rgba(34,211,238,0.25)" : "1px solid transparent",
                    }}
                  >
                    <p
                      className="text-xs font-mono mb-0.5"
                      style={{ color: i === current ? s.accent : "#4a5878" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <p
                      className="text-xs font-medium leading-tight"
                      style={{
                        color: i === current ? "#e8edf5" : "#6b7fa3",
                        fontFamily: "'Plus Jakarta Sans'",
                      }}
                    >
                      {s.title}
                    </p>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main slide area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 relative overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                initial={{ opacity: 0, x: direction * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -40 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(ellipse at 70% 20%, ${slide.accent}0d 0%, transparent 60%), #0f1623`,
                }}
              >
                <SlideRenderer slide={slide} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Speaker notes */}
          <AnimatePresence>
            {showNotes && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 180, opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="shrink-0 overflow-hidden"
                style={{ borderTop: "1px solid rgba(255,255,255,0.06)", background: "#090d18" }}
              >
                <div className="flex items-start gap-4 px-6 py-4 h-full">
                  <div className="shrink-0">
                    <p className="text-xs uppercase tracking-widest font-mono text-slate-600">
                      Speaker Notes
                    </p>
                  </div>
                  <div className="flex-1 overflow-y-auto">
                    <p className="text-sm text-slate-400 leading-relaxed">{slide.notes}</p>
                  </div>
                  <div
                    className="shrink-0 rounded-xl px-4 py-3 max-w-xs"
                    style={{ background: "rgba(34,211,238,0.07)", border: "1px solid rgba(34,211,238,0.15)" }}
                  >
                    <p className="text-xs uppercase tracking-widest font-mono text-cyan-600 mb-1">
                      Key Takeaway
                    </p>
                    <p className="text-sm text-cyan-300">{slide.keyTakeaway}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Controls */}
          <div
            className="shrink-0 flex items-center justify-between px-6 py-3"
            style={{ borderTop: "1px solid rgba(255,255,255,0.05)", background: "#0b0f1a" }}
          >
            <button
              onClick={() => go(current - 1)}
              disabled={current === 0}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all disabled:opacity-30"
              style={{ background: "rgba(255,255,255,0.05)", color: "#a8b8d8" }}
            >
              <ChevronLeft size={16} />
              Previous
            </button>

            <div className="flex gap-1.5">
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => go(i)}
                  className="transition-all rounded-full"
                  style={{
                    width: i === current ? "24px" : "6px",
                    height: "6px",
                    background: i === current ? slide.accent : "rgba(255,255,255,0.15)",
                  }}
                />
              ))}
            </div>

            <button
              onClick={() => go(current + 1)}
              disabled={current === SLIDES.length - 1}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all disabled:opacity-30"
              style={{ background: "rgba(255,255,255,0.05)", color: "#a8b8d8" }}
            >
              Next
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Keyboard hint */}
      <div
        className="fixed bottom-16 right-4 text-xs font-mono opacity-30 pointer-events-none"
        style={{ color: "#6b7fa3" }}
      >
        ← → to navigate · N for notes
      </div>
    </div>
  );
}
