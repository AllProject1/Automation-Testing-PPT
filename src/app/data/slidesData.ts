export interface Slide {
  id: number;
  title: string;
  subtitle?: string;
  content: {
    sections?: {
      heading: string;
      points: string[];
    }[];
    bullets?: string[];
    comparison?: {
      headers: string[];
      rows: { label: string; values: string[] }[];
    };
    timeline?: {
      time: string;
      event: string;
    }[];
    tools?: {
      name: string;
      purpose: string;
      advantages: string[];
    }[];
    frameworks?: {
      name: string;
      description: string;
      usage: string;
    }[];
    workflow?: {
      step: string;
      description: string;
    }[];
    future?: string[];
  };
  speakerNotes: string[];
  realWorldExample: string;
  suggestedVisual: string;
  keyTakeaway: string;
  caseStudy?: {
    title: string;
    whatHappened: string[];
    impact: string[];
    lessonsLearned: string[];
    quote: string;
  };
}

export const slides: Slide[] = [
  {
    id: 1,
    title: "Automation Testing",
    subtitle: "Ensuring Quality Through Intelligent Automation",
    content: {},
    speakerNotes: [
      "Welcome everyone! Today we're going to explore one of the most critical aspects of modern software development - Automation Testing.",
      "Whether you're a college student exploring career options, a fresher entering the industry, or someone curious about how software quality is maintained, this presentation will give you a comprehensive understanding.",
      "By the end of this 15-minute session, you'll understand what testing is, why it matters, and how automation is revolutionizing software quality.",
      "Let's begin our journey into the world of intelligent automation!"
    ],
    realWorldExample: "Every app you use daily - WhatsApp, Instagram, Banking apps - goes through rigorous automation testing before reaching your phone.",
    suggestedVisual: "Modern gradient background with testing icons, gears, and checkmarks. Professional corporate theme with blue and purple accents.",
    keyTakeaway: "Automation testing is the backbone of modern software development, ensuring quality at scale."
  },
  {
    id: 2,
    title: "What is Software Testing?",
    subtitle: "The Foundation of Quality Software",
    content: {
      sections: [
        {
          heading: "Definition",
          points: [
            "Process of evaluating software to identify defects",
            "Ensures the application works as expected",
            "Validates that requirements are met"
          ]
        },
        {
          heading: "Verification vs Validation",
          points: [
            "Verification: Are we building the product right?",
            "Validation: Are we building the right product?"
          ]
        },
        {
          heading: "Types of Testing",
          points: [
            "Manual Testing: Human testers execute test cases",
            "Automation Testing: Scripts execute test cases automatically"
          ]
        }
      ],
      bullets: [
        "Find bugs before users do",
        "Ensure functionality works correctly",
        "Validate user experience",
        "Verify performance and security",
        "Reduce business risks"
      ]
    },
    speakerNotes: [
      "Let's start with the basics. Software testing is like quality inspection in manufacturing - but for software.",
      "Imagine you're buying a new car. Before it reaches the showroom, it goes through hundreds of quality checks. Software testing works the same way.",
      "Verification asks: Did we build the login feature correctly? Validation asks: Is this the login feature users actually need?",
      "There are two main approaches: Manual testing where humans click through the application, and Automation testing where scripts do the clicking.",
      "Think of manual testing as checking each light bulb by hand, and automation as having a machine that can check thousands instantly."
    ],
    realWorldExample: "Real-life analogy: Testing software is like a chef tasting food before serving. Manual testing is the chef tasting once, automation testing is having a consistent taste-testing system that checks every dish automatically.",
    suggestedVisual: "Split screen showing manual tester at computer vs. automation scripts running. Include icons for verification (checklist) and validation (target). Use flowchart showing testing process.",
    keyTakeaway: "Software testing is the systematic process of finding defects before they reach end users, saving time, money, and reputation."
  },
  {
    id: 3,
    title: "Why Do We Need Testing?",
    subtitle: "The $440 Million Lesson: Knight Capital Disaster",
    content: {
      bullets: [
        "Software defects can cause catastrophic financial losses",
        "Testing prevents deployment failures",
        "Quality assurance protects business reputation",
        "Early defect detection saves exponential costs"
      ]
    },
    caseStudy: {
      title: "Knight Capital Case Study (2012)",
      whatHappened: [
        "Software deployment went wrong on August 1, 2012",
        "Old unused code was accidentally activated",
        "New trading software and legacy code ran simultaneously",
        "System started executing incorrect automated stock trades",
        "Bought high and sold low repeatedly",
        "No proper testing of deployment process"
      ],
      impact: [
        "Lost $440 million in just 45 minutes",
        "Stock price collapsed from $10 to $2",
        "Company nearly bankrupted overnight",
        "Had to be acquired to survive",
        "Reputation destroyed in financial markets",
        "Thousands of erroneous trades executed"
      ],
      lessonsLearned: [
        "Testing is NOT optional - it's critical",
        "Deployment validation must be rigorous",
        "Regression testing prevents old bugs from returning",
        "Monitoring systems must detect anomalies immediately",
        "Rollback strategies are essential",
        "Code versioning and deployment controls save businesses",
        "Automated testing could have prevented this disaster"
      ],
      quote: "One software defect can cost millions of dollars. Testing is an investment, not an expense."
    },
    speakerNotes: [
      "Now let me share a story that perfectly illustrates why testing is absolutely critical. This is the Knight Capital disaster of 2012.",
      "Knight Capital was a major financial trading firm. On August 1, 2012, they deployed new trading software.",
      "But here's what went wrong: During deployment, old legacy code that should have been removed was accidentally activated.",
      "The old code started buying stocks at high prices and selling them at low prices - automatically, repeatedly, for 45 minutes.",
      "In those 45 minutes, they lost $440 MILLION dollars. Their stock price crashed from $10 to $2 per share.",
      "The company was nearly destroyed and had to be acquired just to survive. All because of inadequate testing.",
      "This could have been prevented with proper regression testing, deployment validation, and automated test suites.",
      "Remember this: Testing is not an expense, it's an insurance policy against catastrophic failure."
    ],
    realWorldExample: "Knight Capital Group lost $440 million in 45 minutes due to a software deployment error that could have been caught with proper testing and validation procedures.",
    suggestedVisual: "Timeline infographic showing: 8:00 AM (Deployment) → 9:30 AM (Market Opens) → 10:15 AM ($440M Lost). Include cause-and-effect flowchart: Deployment Error → Old Code Activated → Wrong Trades → Financial Disaster. Use red warning colors and declining graph visualization.",
    keyTakeaway: "Software defects can destroy businesses overnight. Proper testing, especially automated regression testing, is not optional—it's a business survival requirement."
  },
  {
    id: 4,
    title: "What is Automation Testing?",
    subtitle: "Scripts That Test Your Software",
    content: {
      sections: [
        {
          heading: "Definition",
          points: [
            "Using automated tools to execute test cases",
            "Scripts compare expected vs actual results",
            "Runs tests faster and more frequently than humans",
            "Executes thousands of tests in minutes"
          ]
        },
        {
          heading: "How Automation Works",
          points: [
            "1. Write test scripts in programming languages (Java, Python, JavaScript)",
            "2. Scripts interact with application (click, type, navigate)",
            "3. Compare actual results with expected results",
            "4. Generate detailed test reports automatically"
          ]
        }
      ],
      comparison: {
        headers: ["Aspect", "Manual Testing", "Automation Testing"],
        rows: [
          { label: "Speed", values: ["Slower", "Much faster"] },
          { label: "Accuracy", values: ["Human errors possible", "100% consistent"] },
          { label: "Repeatability", values: ["Tedious to repeat", "Runs unlimited times"] },
          { label: "Cost (Short-term)", values: ["Lower initial cost", "Higher initial investment"] },
          { label: "Cost (Long-term)", values: ["Expensive", "Cost-effective"] },
          { label: "Best for", values: ["Exploratory testing, UX", "Regression, smoke tests"] },
          { label: "Human effort", values: ["High", "Low after setup"] }
        ]
      }
    },
    speakerNotes: [
      "So what exactly is automation testing? Think of it as having a robot that can test your software 24/7.",
      "Instead of a human clicking through your app, you write code - called test scripts - that does the clicking automatically.",
      "These scripts can fill forms, click buttons, navigate pages, and verify results - all automatically.",
      "For example, to test a login page: A manual tester types username, password, clicks login, and checks if it works. An automation script does the same thing in seconds and can repeat it 1000 times without getting tired.",
      "The key difference: automation scripts compare the actual result with the expected result automatically and tell you if something failed.",
      "Look at this comparison table. While manual testing has its place, automation excels at repetitive tasks, regression testing, and large-scale testing."
    ],
    realWorldExample: "Think of an ATM machine testing: Manually testing withdrawal for all amounts ($10, $20, $50, $100...) for all account types would take days. Automation scripts can test thousands of combinations in hours.",
    suggestedVisual: "Workflow diagram showing: Test Script → Selenium WebDriver → Browser → Application → Results Comparison → Report. Include side-by-side comparison table. Use icons: human for manual, robot/automation for automated testing.",
    keyTakeaway: "Automation testing uses scripts to execute tests automatically, making testing faster, more accurate, and infinitely repeatable - perfect for regression and repetitive test scenarios."
  },
  {
    id: 5,
    title: "Why Automation Testing?",
    subtitle: "The Business Case for Automation",
    content: {
      sections: [
        {
          heading: "Key Benefits",
          points: [
            "⚡ Faster Execution: Tests run 10-100x faster than manual",
            "♻️ Reusability: Write once, run thousands of times",
            "🎯 Better Accuracy: Eliminates human errors",
            "📊 Increased Coverage: Test more scenarios in less time",
            "🔄 Continuous Testing: Integrate with CI/CD pipelines",
            "💰 Cost Savings: Reduces long-term testing costs by 40-70%"
          ]
        },
        {
          heading: "Real-World Examples",
          points: [
            "Login Testing: Test 100 user accounts in 5 minutes vs 2 hours manually",
            "E-commerce Checkout: Verify payment with 20 different cards automatically",
            "Banking Transactions: Test fund transfers across 1000 scenarios overnight",
            "Mobile App Updates: Regression test 500 features before each release"
          ]
        }
      ],
      comparison: {
        headers: ["Factor", "Manual Testing", "Automation Testing"],
        rows: [
          { label: "Execution Time", values: ["100 tests = 50 hours", "100 tests = 2 hours"] },
          { label: "Overnight Runs", values: ["Not possible", "Yes, unattended"] },
          { label: "ROI Timeline", values: ["Immediate", "3-6 months payback"] },
          { label: "Scalability", values: ["Limited by team size", "Infinitely scalable"] },
          { label: "Frequency", values: ["Once per cycle", "Multiple times daily"] }
        ]
      }
    },
    speakerNotes: [
      "Now you might ask: Why should organizations invest in automation? Let me show you the compelling business case.",
      "Speed: Imagine testing login functionality with 1000 different user accounts. Manually, this might take days. Automated scripts can do this in minutes.",
      "Reusability: Once you write a test script, you can run it thousands of times. Every time code changes, every night, before every release - at no additional cost.",
      "Accuracy: Humans get tired, make mistakes, skip steps. Automation executes the exact same steps every single time with zero variation.",
      "Coverage: Want to test your e-commerce checkout with 50 different payment methods, in 10 countries, with various discount codes? Automation makes this feasible.",
      "Continuous Testing: In modern DevOps, code is deployed multiple times per day. Automation runs tests automatically with every code commit.",
      "Cost: Yes, automation has upfront costs - but companies see 40-70% reduction in testing costs within 6-12 months.",
      "A real example: Amazon runs thousands of automated tests before deploying code. Without automation, they couldn't deploy as frequently as they do."
    ],
    realWorldExample: "Netflix runs thousands of automated tests in their CI/CD pipeline. They deploy code hundreds of times per day - impossible without automation. Their automation suite catches defects in minutes that would take human testers days to find.",
    suggestedVisual: "Benefits shown as icons with statistics. ROI graph showing manual vs automation costs over time (intersection at 6 months). Include visual examples of login automation, checkout flow automation. Use green for benefits, gold for cost savings.",
    keyTakeaway: "Automation testing delivers faster execution, better accuracy, and significant cost savings - enabling organizations to test more, deploy faster, and maintain higher quality at scale."
  },
  {
    id: 6,
    title: "Automation Testing Life Cycle (ATLC)",
    subtitle: "From Planning to Maintenance",
    content: {
      workflow: [
        {
          step: "1. Requirement Analysis",
          description: "Identify what to automate: repetitive tests, regression suites, smoke tests. Calculate ROI potential."
        },
        {
          step: "2. Tool Selection",
          description: "Choose appropriate tools: Selenium for web, Appium for mobile, Playwright for modern apps. Consider team skills and budget."
        },
        {
          step: "3. Framework Design",
          description: "Create reusable framework structure: Page Object Model, data-driven approach, reporting mechanisms."
        },
        {
          step: "4. Test Script Development",
          description: "Write automated test scripts following coding standards. Implement proper waits, assertions, and error handling."
        },
        {
          step: "5. Test Execution",
          description: "Run tests in different environments: local, staging, production. Execute via CI/CD or scheduled runs."
        },
        {
          step: "6. Reporting & Analysis",
          description: "Generate detailed reports: pass/fail status, screenshots, logs. Analyze failures and track metrics."
        },
        {
          step: "7. Maintenance",
          description: "Update scripts when UI changes. Refactor flaky tests. Keep frameworks current with application updates."
        }
      ],
      bullets: [
        "Not all tests should be automated - focus on high-value scenarios",
        "Framework design is critical - saves time in the long run",
        "Maintenance is ongoing - budget 30% effort for script updates",
        "Good reporting drives decision-making and trust"
      ]
    },
    speakerNotes: [
      "Automation testing is not just about writing scripts. It follows a structured lifecycle, just like software development.",
      "Step 1 - Requirement Analysis: You don't automate everything. Focus on tests that run frequently, are stable, and provide high ROI. Login? Yes. One-time edge case? Probably no.",
      "Step 2 - Tool Selection: Choose tools based on your application type. Web apps? Selenium or Playwright. Mobile? Appium. Desktop? Others. Also consider team expertise.",
      "Step 3 - Framework Design: This is crucial. A good framework makes writing new tests easy. Use design patterns like Page Object Model for maintainability.",
      "Step 4 - Script Development: This is where you actually write code. Follow coding standards, use proper naming conventions, add comments. Think of it as software development.",
      "Step 5 - Execution: Run tests across environments. Integrate with CI/CD so tests run automatically with every code commit. Schedule nightly regression suites.",
      "Step 6 - Reporting: Generate detailed HTML reports with screenshots, logs, and metrics. Good reports help developers fix issues quickly.",
      "Step 7 - Maintenance: This is critical and often overlooked. When the UI changes, scripts break. Budget 30% of your automation effort for maintenance.",
      "Remember: Automation is a software development project itself. It needs planning, architecture, and ongoing maintenance."
    ],
    realWorldExample: "A typical e-commerce company automation journey: Month 1-2: Analyze and select tools. Month 3-4: Build framework. Month 5-8: Develop 200 test scripts. Month 9 onwards: Execute daily and maintain. ROI positive by month 10.",
    suggestedVisual: "Circular lifecycle diagram with 7 connected stages, each with an icon. Include arrows showing the flow and iteration. Add a side panel showing 'Best Practices' for each phase. Use blue and teal gradient for modern look.",
    keyTakeaway: "Automation testing follows a structured lifecycle from analysis to maintenance. Success requires proper planning, framework design, and ongoing investment in maintenance - treat it as a software project."
  },
  {
    id: 7,
    title: "Popular Automation Testing Tools",
    subtitle: "Industry-Standard Solutions",
    content: {
      tools: [
        {
          name: "Selenium",
          purpose: "Web browser automation - industry standard for 15+ years",
          advantages: [
            "Supports multiple languages (Java, Python, C#, JavaScript)",
            "Cross-browser testing (Chrome, Firefox, Safari, Edge)",
            "Open source and free",
            "Huge community support",
            "Integration with all major frameworks"
          ]
        },
        {
          name: "Playwright",
          purpose: "Modern web testing framework by Microsoft",
          advantages: [
            "Faster and more reliable than Selenium",
            "Auto-wait for elements (reduces flaky tests)",
            "Built-in parallel execution",
            "API testing capabilities",
            "Better debugging with trace viewer"
          ]
        },
        {
          name: "Cypress",
          purpose: "JavaScript-based modern testing framework",
          advantages: [
            "Real-time test execution viewing",
            "Time-travel debugging",
            "Automatic waiting",
            "Easy setup for React/Angular/Vue apps",
            "Great developer experience"
          ]
        },
        {
          name: "Appium",
          purpose: "Mobile app automation (iOS & Android)",
          advantages: [
            "Native, hybrid, and mobile web apps",
            "Same API for iOS and Android",
            "Reuse skills from Selenium",
            "Open source"
          ]
        },
        {
          name: "TestNG / JUnit",
          purpose: "Test framework and execution engine",
          advantages: [
            "Organize tests into suites",
            "Parallel execution",
            "Data-driven testing",
            "Detailed reporting",
            "Annotations for test control"
          ]
        },
        {
          name: "Jenkins",
          purpose: "Continuous Integration / Continuous Deployment",
          advantages: [
            "Automate test execution",
            "Schedule test runs",
            "Integration with version control",
            "Email notifications on failures",
            "Plugin ecosystem for all tools"
          ]
        }
      ],
      comparison: {
        headers: ["Feature", "Selenium", "Playwright"],
        rows: [
          { label: "Speed", values: ["Good", "Faster"] },
          { label: "Auto-wait", values: ["Manual waits needed", "Built-in intelligent waiting"] },
          { label: "Language Support", values: ["Java, Python, C#, JS, Ruby", "JavaScript, TypeScript, Python, C#"] },
          { label: "Learning Curve", values: ["Moderate", "Easier"] },
          { label: "Community", values: ["Very large (15+ years)", "Growing rapidly"] },
          { label: "Best For", values: ["Mature projects, Java shops", "Modern web apps, speed critical"] }
        ]
      }
    },
    speakerNotes: [
      "Let's explore the most popular automation tools in the industry. These are tools you'll encounter in job descriptions and real projects.",
      "Selenium: This is the grandfather of web automation. Been around for 15+ years. If you're learning automation, start here. Works with any programming language, any browser. Free and open source.",
      "Playwright: The new kid on the block from Microsoft. It's faster, more reliable, and handles modern web apps better. Auto-waits for elements, reducing flaky tests. Many companies are migrating from Selenium to Playwright.",
      "Cypress: Very popular in the JavaScript ecosystem. Great for testing React, Angular, Vue applications. Provides amazing developer experience with time-travel debugging.",
      "Appium: If you want to test mobile apps - iOS or Android - Appium is the go-to tool. Uses similar concepts to Selenium, so the learning curve is manageable.",
      "TestNG and JUnit: These aren't automation tools per se, but frameworks that organize and execute your tests. They provide annotations, test suites, parallel execution, and reporting.",
      "Jenkins: This is your CI/CD engine. Jenkins runs your automated tests automatically when code is committed, schedules nightly runs, and sends notifications.",
      "Looking at Playwright vs Selenium: Selenium has the larger community and maturity. Playwright is faster and more modern. Choose based on your project needs and team expertise."
    ],
    realWorldExample: "Google uses Selenium extensively for Chrome testing. Microsoft uses Playwright for Edge and VS Code testing. Netflix runs thousands of tests using a combination of Selenium, custom frameworks, and CI/CD integration. Most Fortune 500 companies use Selenium or are transitioning to Playwright.",
    suggestedVisual: "Tool cards layout with logos/icons for each tool. Include comparison table for Selenium vs Playwright. Add 'Industry Usage' badges (e.g., 'Used by Google, Amazon, Microsoft'). Use technology-themed icons and modern color scheme.",
    keyTakeaway: "The automation tool landscape is rich and diverse. Selenium remains the industry standard, while Playwright represents the future. Choose tools based on application type, team skills, and project requirements - and master at least one deeply."
  },
  {
    id: 8,
    title: "Automation Testing Frameworks",
    subtitle: "Architectural Patterns for Test Automation",
    content: {
      frameworks: [
        {
          name: "Linear Framework",
          description: "Record and playback. Each test is independent script. Simple but not maintainable.",
          usage: "Small projects, POCs, beginners learning automation"
        },
        {
          name: "Modular Framework",
          description: "Break application into modules/components. Create reusable test scripts for each module.",
          usage: "Medium projects with distinct application modules"
        },
        {
          name: "Data-Driven Framework",
          description: "Test logic separated from test data. Same test runs with different data sets from Excel/CSV/DB.",
          usage: "Testing same functionality with multiple data sets (e.g., login with 100 users)"
        },
        {
          name: "Keyword-Driven Framework",
          description: "Test cases written in keywords (e.g., 'ENTER_USERNAME', 'CLICK_LOGIN'). Non-programmers can write tests.",
          usage: "Teams with manual testers transitioning to automation"
        },
        {
          name: "Hybrid Framework",
          description: "Combination of multiple frameworks. Takes best features from data-driven, keyword-driven, and modular.",
          usage: "Enterprise projects requiring flexibility and scalability"
        },
        {
          name: "BDD Framework (Cucumber/SpecFlow)",
          description: "Tests written in plain English (Gherkin language). Example: 'Given user on login page, When enters credentials, Then sees dashboard'",
          usage: "Projects requiring collaboration between business, QA, and developers"
        }
      ],
      comparison: {
        headers: ["Framework", "Maintainability", "Scalability", "Complexity", "Best For"],
        rows: [
          { label: "Linear", values: ["Low", "Low", "Very Low", "Learning/POC"] },
          { label: "Modular", values: ["Medium", "Medium", "Medium", "Medium projects"] },
          { label: "Data-Driven", values: ["High", "High", "Medium", "Multiple data scenarios"] },
          { label: "Keyword-Driven", values: ["High", "Medium", "High", "Non-technical users"] },
          { label: "Hybrid", values: ["Very High", "Very High", "High", "Enterprise projects"] },
          { label: "BDD", values: ["High", "High", "High", "Business collaboration"] }
        ]
      }
    },
    speakerNotes: [
      "Now let's talk about frameworks - the architectural patterns that organize your automation code.",
      "Linear Framework: This is the simplest. You record your actions and play them back. Think of it like recording a macro. Good for learning, terrible for real projects because it's not maintainable.",
      "Modular Framework: Here you divide your app into modules - login, checkout, profile. Create reusable functions for each. When login UI changes, you update one module, not 100 tests.",
      "Data-Driven Framework: Imagine testing login with 100 different users. Instead of writing 100 test scripts, you write one script and feed it 100 data sets from Excel or database.",
      "Keyword-Driven: You create keywords like ENTER_TEXT, CLICK_BUTTON. Non-programmers can write tests using these keywords. Very powerful for teams transitioning manual testers.",
      "Hybrid Framework: This is what most enterprises use. It combines the best of all worlds - modular structure, data-driven approach, some keyword-driven elements. It's complex but powerful.",
      "BDD Framework: Using tools like Cucumber, you write tests in plain English. 'Given I am on the login page, When I enter valid credentials, Then I see the dashboard.' Business analysts can understand and even write these.",
      "In the industry, you'll mostly see Hybrid and BDD frameworks. They require upfront investment but pay off massively in maintainability."
    ],
    realWorldExample: "Facebook uses a hybrid framework combining modular and data-driven approaches. Their test suite has over 50,000 automated tests organized in a highly maintainable framework. Amazon uses BDD for many customer-facing features to ensure business requirements are directly testable.",
    suggestedVisual: "Framework pyramid showing evolution from Linear (bottom) to Hybrid/BDD (top). Include comparison table with color coding (green = good, yellow = moderate, red = limited). Show code snippet example for BDD Gherkin syntax. Use architectural diagram icons.",
    keyTakeaway: "Frameworks provide structure and maintainability to automation projects. While Linear is good for learning, enterprise projects use Hybrid or BDD frameworks that balance complexity with long-term maintainability and scalability."
  },
  {
    id: 9,
    title: "Automation Testing in DevOps & CI/CD",
    subtitle: "Continuous Testing for Continuous Delivery",
    content: {
      sections: [
        {
          heading: "DevOps Testing Pipeline",
          points: [
            "Continuous Integration (CI): Automatically build and test when code is committed",
            "Continuous Testing (CT): Tests run automatically at every stage",
            "Continuous Delivery (CD): Automatically deploy to staging after tests pass",
            "Continuous Deployment: Automatically deploy to production after validation"
          ]
        },
        {
          heading: "CI/CD Workflow",
          points: [
            "1. Developer commits code to Git (GitHub, GitLab, Bitbucket)",
            "2. CI tool (Jenkins, GitHub Actions) detects commit",
            "3. Build application automatically",
            "4. Run unit tests → Integration tests → API tests",
            "5. Run UI automation tests (Selenium/Playwright)",
            "6. Generate test reports with pass/fail status",
            "7. If all tests pass → Deploy to staging/production",
            "8. If tests fail → Send alert to team, block deployment"
          ]
        }
      ],
      workflow: [
        {
          step: "Developer Commits Code",
          description: "Push to GitHub/GitLab repository"
        },
        {
          step: "CI Server Triggered",
          description: "Jenkins/GitHub Actions detects commit"
        },
        {
          step: "Build Application",
          description: "Compile code, resolve dependencies"
        },
        {
          step: "Run Automated Tests",
          description: "Unit → API → UI tests in parallel"
        },
        {
          step: "Generate Reports",
          description: "Detailed HTML reports with screenshots"
        },
        {
          step: "Deploy or Alert",
          description: "Success = Deploy | Failure = Notify team"
        }
      ],
      bullets: [
        "Modern companies deploy 10-100+ times per day",
        "Impossible without automated testing in CI/CD",
        "Tests act as safety net preventing bad code from reaching production",
        "Failed tests automatically block deployments",
        "Provides rapid feedback to developers (results in 5-15 minutes)"
      ]
    },
    speakerNotes: [
      "This is where automation testing truly shines - in the DevOps and CI/CD world.",
      "Let me paint a picture: A developer at Google makes a small code change. Within minutes, thousands of automated tests run. If they all pass, the code goes to production. If one fails, deployment is blocked. This happens hundreds of times every single day.",
      "This is Continuous Integration and Continuous Deployment - and it's impossible without automation.",
      "Here's the workflow: Developer writes code and commits to GitHub. Immediately, Jenkins or GitHub Actions wakes up and says 'I see new code!'",
      "The CI server builds the application, then runs automated tests - unit tests, API tests, and UI tests - all in parallel for speed.",
      "If all tests pass, the code is automatically deployed to staging or even production. If any test fails, deployment is blocked and the team is alerted immediately.",
      "Why is this powerful? Imagine manual testing this. Every code commit would require manual testers to spend hours verifying. You'd deploy once a week at best.",
      "With automation in CI/CD, companies deploy 50-100 times per day. Amazon deploys every 11 seconds. Netflix deploys thousands of times per day.",
      "The tests act as a safety net. They catch bugs in minutes, not days. Developers get immediate feedback.",
      "This is the future of software delivery, and automation testing is the enabler."
    ],
    realWorldExample: "Amazon deploys code to production every 11.7 seconds on average. This is only possible because they have a robust CI/CD pipeline with thousands of automated tests running continuously. Google runs over 4 million automated tests per day across their codebase, enabling rapid innovation while maintaining quality.",
    suggestedVisual: "Vertical pipeline flowchart showing: Developer → Git Commit → Build → Automated Tests (parallel branches) → Reports → Deploy (success) / Alert (failure). Include logos for GitHub, Jenkins, GitHub Actions. Use green checkmarks for success path, red X for failure path. Add metrics: '4M tests/day at Google', 'Deploy every 11.7s at Amazon'.",
    keyTakeaway: "Automation testing is the backbone of modern CI/CD pipelines, enabling companies to deploy multiple times daily with confidence. Without automated testing, DevOps and continuous deployment would be impossible at scale."
  },
  {
    id: 10,
    title: "Future of Automation Testing",
    subtitle: "AI, Self-Healing, and Beyond",
    content: {
      future: [
        "🤖 AI-Powered Testing: ML algorithms identify high-risk areas to test. AI generates test cases automatically from requirements.",
        "🔧 Self-Healing Automation: Tests automatically fix themselves when UI changes. No more brittle scripts breaking with every release.",
        "✨ Generative AI Test Creation: Tools like ChatGPT and GitHub Copilot generate test scripts from natural language. 'Test login with invalid password' → generates complete test code.",
        "🚀 Autonomous Testing: AI-driven tools explore applications like human testers. Find bugs without pre-written test cases. Visual AI compares UI screenshots for differences.",
        "⬅️ Shift-Left Testing: Testing earlier in development cycle. Developers write automation tests before writing code (TDD). Catch defects when they're cheapest to fix.",
        "☁️ Cloud-Based Testing: Run tests on cloud infrastructure. Scale to 1000s of parallel tests. Cross-browser testing without maintaining local infrastructure."
      ],
      sections: [
        {
          heading: "Career Opportunities in Automation Testing",
          points: [
            "High demand - every software company needs automation engineers",
            "Salaries: $60K-$150K+ depending on experience and location",
            "Roles: QA Automation Engineer, SDET, Test Architect, DevOps Engineer",
            "Skills in demand: Selenium, Playwright, Java/Python, CI/CD, API Testing",
            "Career growth: Junior QA → Automation Engineer → Senior SDET → QA Architect → Engineering Manager"
          ]
        },
        {
          heading: "Key Takeaways from This Presentation",
          points: [
            "✅ Testing prevents catastrophic failures (remember Knight Capital!)",
            "✅ Automation makes testing faster, cheaper, and more reliable",
            "✅ Modern software delivery depends on automated testing in CI/CD",
            "✅ Multiple tools and frameworks - choose based on project needs",
            "✅ AI is transforming testing - self-healing and autonomous testing ahead",
            "✅ Excellent career path with high demand and competitive salaries"
          ]
        }
      ]
    },
    speakerNotes: [
      "Let's look into the future of automation testing - and it's incredibly exciting!",
      "AI-Powered Testing: Imagine AI analyzing your code changes and automatically determining which tests to run. Or AI reading your requirements and generating test cases automatically. This is happening NOW with tools like Testim and Applitools.",
      "Self-Healing Automation: Today's biggest pain point - tests break when UI changes. Future tools will automatically update themselves. Element ID changed? AI detects and fixes it automatically. Companies like Testim and Mabl are already doing this.",
      "Generative AI: ChatGPT and GitHub Copilot can already generate test scripts. You describe what you want to test in English, and it writes the Selenium or Playwright code. This will make automation accessible to everyone.",
      "Autonomous Testing: AI agents that explore your application like human testers, but faster. They click around, find bugs, and report issues - without pre-written test scripts. Visual AI compares screenshots pixel-by-pixel.",
      "Shift-Left: Testing is moving earlier in the development process. Developers write tests before code. This catches defects when they're cheapest to fix.",
      "Now, career opportunities: Automation testing is a fantastic career choice. High demand, great salaries ranging from $60K to $150K+, and continuous learning.",
      "You can start as a Junior QA, learn automation, become an SDET (Software Development Engineer in Test), progress to Test Architect, and even move into DevOps or Engineering Management.",
      "The skills you need: Start with Selenium or Playwright, learn Java or Python, understand CI/CD, practice API testing. The barrier to entry is very manageable.",
      "In conclusion: Testing saves businesses from disasters. Automation makes testing scalable. AI is making automation smarter. And this creates amazing career opportunities for all of you.",
      "Thank you for your attention! I hope this presentation has inspired you to explore automation testing as a career or implement it in your projects."
    ],
    realWorldExample: "Salesforce uses AI-powered testing tools that automatically generate test cases and identify flaky tests. Their self-healing framework automatically updates 40% of broken tests without human intervention. This saves their QA team thousands of hours annually.",
    suggestedVisual: "Futuristic theme with AI brain icon connected to testing tools. Timeline showing evolution: Past (Manual) → Present (Automation) → Future (AI-driven). Career path visualization showing progression and salary ranges. Include company logos using these technologies (Google, Microsoft, Amazon, Netflix). Use gradient colors purple-to-blue for future theme.",
    keyTakeaway: "The future of automation testing is AI-driven, self-healing, and autonomous. This evolution creates exciting career opportunities in a field that combines software development skills with quality engineering - a perfect career choice for the next decade."
  }
];
