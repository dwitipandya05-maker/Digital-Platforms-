/* =====================================================================
   SESSIONS DATA — this is the ONLY file you edit each week.
   ---------------------------------------------------------------------
   To add a new session:
   1. Put the deck in /slides (name it like 2026-12-11-topic.pdf, no
      spaces). Remove any personal data first.
   2. Copy the TEMPLATE at the bottom of this file, paste it at the END
      of the SESSIONS list (before the closing  ];  ) and fill it in.
   3. Copy sessions/_template.html to sessions/<your-id>.html and put
      your id in its data-id (and its <title>).
   4. Update SITE.updated below, then commit + push to GitHub.
   Home, Sessions and Practice pick the new session up automatically.
   ===================================================================== */

window.SITE = {
  course: "Digital Platforms",
  school: "ESSEC Business School",
  term: "Fall 2026",
  instructor: "Madina Kalyayeva",
  student: "Dwiti Pandya",
  updated: "2026-12-13",                 // change this date whenever you add a session
  tagline:
    "A page for every session of the semester: the key ideas, a glossary, short games to lock them in, and the original slides.",
  byline:
    "A revision hub for ESSEC’s Digital Platforms course, built by Dwiti Pandya. Every session of the semester has its own page, turned from the lecture deck into key ideas, games and the original slides."
};

window.SESSIONS = [
  /* ------------------------------------------------------------------ */
  {
    id: "vibe-coding",                       // used in the URL: /#vibe-coding
    stuck: "A website is just structure, style and behaviour: three files talking to each other.",
    notes: "Before this session I thought building a website meant learning to code first. Watching Claude Design hand a design to Claude Code, and GitHub and Vercel turn it into a live link, changed that: the real skill is describing clearly what you want. This site is my proof that it works.",
    topics: ["Building", "AI"],
    num: "Lab",                              // label shown on the tab; leave out to number automatically
    tabLabel: "Vibe Coding",                 // short name shown on the tab
    date: "2026-10-09",                      // YYYY-MM-DD
    title: "Vibe coding with Claude, GitHub & Vercel",
    highlight: "Vibe coding",                // word(s) from title shown as a pill
    speakers: "Yibo, Nirvan & Rishabh",
    org: "LaunchLab",
    summary:
      "How to go from an idea to a live website without writing code by hand: design the front end in Claude Design, build it with Claude Code, store it on GitHub and publish it with Vercel.",
    slides: "slides/2026-10-09-vibe-coding.pdf",
    takeaways: [
      {
        title: "Design the front end first",
        text: "Claude Design builds the visual shell from a description. Strong prompts give a role, goal, audience, style, the pages needed and the output wanted. Share → “Handoff to Claude Code…” sends the design on."
      },
      {
        title: "Claude Code builds it",
        text: "An agentic coding system: it reads the whole codebase, runs shell commands, debugs failures, runs routines, refactors and keeps context across the session."
      },
      {
        title: "GitHub stores, Vercel publishes",
        text: "GitHub keeps every file and version in a repository. Vercel turns that repo into a live link and redeploys on every push — plus a preview link for every pull request."
      },
      {
        title: "Static sites forget people",
        text: "A plain site can’t remember users or fetch live data. A backend like Supabase adds sign-up, log-in and a database; logging in is just an API call that returns a token."
      }
    ],
    games: [
      {
        type: "match",
        title: "Git vocabulary",
        intro: "Pair each GitHub term with what it does.",
        pairs: [
          ["Fork", "Your own copy of someone else’s repo on your GitHub account"],
          ["Clone", "Download a repo onto your computer to edit locally"],
          ["Commit", "Save a snapshot of changes with a note — locally only"],
          ["Push", "Send your saved commits up to GitHub"],
          ["Pull request", "Propose changes and ask teammates to review"],
          ["Merge", "Combine approved changes into the main project"]
        ]
      },
      {
        type: "order",
        title: "Idea → live site",
        intro: "Put the workflow in the right order.",
        steps: [
          "Describe the look in Claude Design",
          "Hand the design off to Claude Code",
          "Claude Code builds the real files",
          "Push the project to a GitHub repo",
          "Import the repo into Vercel and deploy",
          "Every new push updates the live site"
        ]
      },
      {
        type: "quiz",
        title: "Quick check",
        intro: "Six questions from the session.",
        questions: [
          {
            q: "Which file do you open to change the text on your main button?",
            options: ["index.html", "styles.css", "script.js"],
            answer: 0,
            why: "index.html holds the words and structure people read."
          },
          {
            q: "Which file do you open to make that button orange?",
            options: ["index.html", "styles.css", "script.js"],
            answer: 1,
            why: "styles.css controls colours, fonts and spacing."
          },
          {
            q: "Which file makes the button do something when clicked?",
            options: ["index.html", "styles.css", "script.js"],
            answer: 2,
            why: "script.js is the behaviour layer: clicks, typing, submitting."
          },
          {
            q: "You just made a commit. Where is it saved?",
            options: ["On GitHub", "On your computer only", "On Vercel"],
            answer: 1,
            why: "A commit is local until you push it."
          },
          {
            q: "You’re working on a team project. Push straight to main, or open a pull request?",
            options: ["Push — it’s faster", "Pull request — teammates review first"],
            answer: 1,
            why: "PRs let others comment and approve before anything is merged."
          },
          {
            q: "What is a login token?",
            options: [
              "Your password, stored in the browser",
              "A temporary pass that tells the site who you are on each request",
              "A row in the user table"
            ],
            answer: 1,
            why: "The browser shows it on every request so you aren’t asked for your password each click. It expires on its own."
          }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "ai-marketing-team",
    stuck: "A chain of small, specialised roles beats one clever assistant.",
    notes: "I came in thinking of AI as one assistant to prompt well. Nick Goh showed it as a team: six roles, clean handoffs and a human approving before production starts. The creative scorer preferring the close-up of a hand on the clasp was my favourite moment.",
    topics: ["AI", "Strategy"],
    num: "04",
    order: 2,                                // same date as "The Brief": show after it
    tabLabel: "AI Marketing Team",
    date: "2026-10-30",
    title: "Building an AI marketing team with Claude",
    highlight: "AI marketing team",
    speakers: "Nick Goh",
    org: "CEO, INSPIRO Consulting · CMO, Yellow Pages Singapore",
    summary:
      "A lite agentic workflow: six specialist roles — from brief writer to creative reviewer — set up as Claude skills inside one project, handing work down a chain, with a human approving at the key step. Demonstrated on a Louis Vuitton “Terra” social launch.",
    slides: "slides/2026-10-30-ai-marketing-team.pdf",
    takeaways: [
      {
        title: "Planning team",
        text: "Brief Writer drafts the brief from project context. Brief Validator critiques it in a fresh chat. Strategist digests the validated brief and shapes the Big Idea one-pager."
      },
      {
        title: "Production team",
        text: "Designer / Art Director creates key visuals (with connectors such as Higgsfield). Copywriter builds the messaging hierarchy and channel copy. Reviewer checks brand voice and signs off."
      },
      {
        title: "Each role is a skill",
        text: "One Claude project holds the instructions and knowledge base; each role is a reusable skill — including a compliance check against Singapore’s advertising code and a creative review scorer. A scheduled task can run the brief builder automatically."
      },
      {
        title: "The human stays in the loop",
        text: "You approve the strategy and save it to the knowledge base before production starts. The AI reviewer then scores the creative — the close-up “hand on the clasp” shot beat the wide desert story."
      }
    ],
    games: [
      {
        type: "order",
        title: "The handoff chain",
        intro: "Rebuild the six-step chain from brief to sign-off.",
        steps: [
          "Brief Writer drafts the brief",
          "Brief Validator reviews it in a new chat",
          "Strategist shapes the Big Idea",
          "You approve and save to the knowledge base",
          "Designer + Copywriter create KVs and channel messaging",
          "Reviewer checks the brand voice"
        ]
      },
      {
        type: "match",
        title: "Who delivers what?",
        intro: "Match each AI team member to their output.",
        pairs: [
          ["Brief Writer", "A draft brief"],
          ["Brief Validator", "A verdict and the top fixes"],
          ["Strategist", "The Big Idea one-pager"],
          ["Designer / Art Director", "Key visual concepts and assets"],
          ["Copywriter", "Channel-by-channel copy"],
          ["Reviewer", "Edits and sign-off"]
        ]
      },
      {
        type: "quiz",
        title: "Quick check",
        intro: "Five questions from the session.",
        questions: [
          {
            q: "Why does the Brief Validator work in a new chat?",
            options: ["To save tokens", "Fresh eyes — no bias from the drafting conversation", "Skills only run in new chats"],
            answer: 1,
            why: "Separating writer and critic gives an independent review."
          },
          {
            q: "Before drafting, what does the Brief Writer need?",
            options: ["Goal, audience, budget and timing", "Only the product photo", "The final key visual"],
            answer: 0,
            why: "Those four inputs make the brief actionable."
          },
          {
            q: "At which step does the human step in?",
            options: ["Never — it’s fully automated", "Approving the strategy and saving it to the knowledge base", "Only at final sign-off"],
            answer: 1,
            why: "Step 4: you approve before production spends effort."
          },
          {
            q: "Which tool was used to generate the key visuals?",
            options: ["Canva", "Higgsfield / Cinema Studio", "Figma"],
            answer: 1,
            why: "The Designer role connected to Higgsfield for KVs."
          },
          {
            q: "Which creative scored higher with the review scorer?",
            options: ["The 3-frame desert Instagram story", "The close-up of a hand on the bag’s clasp"],
            answer: 1,
            why: "About 6.7/10 vs 5.7/10 — a specific craft detail beat a generic scenic shot."
          }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "media-buying",
    stuck: "Organic reach is the slow game; paid media is the fast track.",
    notes: "I used to see ads as a brand simply paying to be seen. What stayed with me is that the objective you pick in Ads Manager quietly decides who sees the ad and what success means, so one wrong choice can waste a whole budget.",
    topics: ["Paid media", "Meta"],
    sourceNote: "Pages listing project groups and presentation slots were removed to protect classmates’ privacy.",
    num: "03",
    tabLabel: "Media Buying",
    date: "2026-10-23",
    title: "Media buying and campaign objectives",
    highlight: "Media buying",
    speakers: "Madina Kalyayeva",
    org: "ESSEC Business School",
    summary:
      "Why organic reach is the slow game and paid media is the fast track, why brands still need media agencies and human strategists next to AI, and how picking the right Meta campaign objective steers everything that follows. Also the brief for the final group project.",
    slides: "slides/2026-10-23-media-buying.pdf",
    takeaways: [
      { title: "Organic builds, paid amplifies", text: "Organic content builds relationships and a brand voice. Paid social is renting premium ad space: precise targeting and fast results, but only for as long as you keep funding it." },
      { title: "Paid social is big money", text: "Social ad spend is projected at US$338.75B worldwide in 2026. In Singapore it grew 15.2% to US$588M in 2025, about a fifth of all ad spend." },
      { title: "AI buys, humans steer", text: "AI can build, buy and optimise campaigns, but it lacks context, strategy and creativity. Bad data means bad recommendations, and platform AI optimises for the platform’s own metrics." },
      { title: "The objective is your GPS", text: "On Meta the objective decides how delivery is optimised, who sees the ad and how success is measured. Awareness sits at the top of the funnel; traffic, engagement and leads in the middle; sales and app promotion at the bottom." }
    ],
    games: [
      {
        type: "sort",
        title: "Funnel sorter",
        intro: "Put each Meta objective in its funnel stage.",
        buckets: ["Top: awareness", "Middle: consideration", "Bottom: conversion"],
        items: [["Awareness", 0], ["Traffic", 1], ["Engagement", 1], ["Leads", 1], ["Sales", 2], ["App promotion", 2]]
      },
      {
        type: "match",
        title: "Pick the objective", glossary: false,
        intro: "Match each brand situation from the slides to its objective.",
        pairs: [
          ["Brand awareness", "Graff promotes a jewellery collection and wants to stay top of mind"],
          ["Traffic", "Club21 runs a sale and wants people to visit its online store"],
          ["Engagement", "A wellness influencer wants more shares on a workout video"],
          ["Leads", "Elemis wants enquiries from people interested in a treatment"],
          ["App promotion", "A new app wants more downloads"],
          ["Sales", "A multi-brand store shows past customers products from its catalogue"]
        ]
      },
      {
        type: "order",
        title: "Choose and tune",
        intro: "Order the steps for picking an objective and optimising the campaign.",
        steps: [
          "Identify the funnel stage you need to move",
          "Define the business goal: engagement, sales or installs",
          "Pick the ad format and budget that fit",
          "Launch and A/B test creatives and calls to action",
          "Monitor CTR, CPA and ROAS",
          "Shift budgets and placements towards what performs"
        ]
      },
      {
        type: "quiz",
        title: "Quick check",
        intro: "Six questions from the session.",
        questions: [
          { q: "How long do paid social campaigns keep delivering results?", options: ["For months after they end", "Only as long as you keep funding them", "Until the algorithm learns the audience"], answer: 1, why: "Paid is rented space: stop paying and the reach stops." },
          { q: "How much did Singapore spend on social media ads in 2025?", options: ["US$119M", "US$588M", "US$2.8B"], answer: 1, why: "US$588M, about a fifth of the US$2.8B total. US$119M was influencer marketing." },
          { q: "Why not hand the whole campaign to AI?", options: ["AI can’t place ads yet", "It lacks context and creativity, and optimises for the platform’s own metrics", "It’s more expensive than people"], answer: 1, why: "Humans check what actually drove incremental sales and bring brand and cultural judgement." },
          { q: "What does the Meta campaign objective decide?", options: ["Only the ad’s colours", "How delivery is optimised, who sees the ad and how it’s measured", "The currency of the budget"], answer: 1, why: "That’s why a wrong objective wastes budget." },
          { q: "Which of these is a common Meta ads mistake?", options: ["Testing several creatives", "Choosing the wrong objective", "Using lookalike audiences"], answer: 1, why: "The others are best practice; picking the wrong objective sends the algorithm after the wrong result." },
          { q: "In the final project, how much budget do groups allocate, and what do they hold back?", options: ["$10,000, nothing held back", "$100,000, with 10–15% as a test-and-learn reserve", "$1M, with 50% for brand"], answer: 1, why: "Split it by platform and funnel stage, and state the CPM, CPC or CPA you assumed." }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "media-brief",
    stuck: "AI drafts; humans decide.",
    notes: "The reverse brief was new to me. Pushing back on a client before spending anything feels risky, but it is the cheapest way to avoid the wrong campaign. The WWF case showed how much thinking sits behind three simple channels.",
    topics: ["Planning", "AI"],
    num: "04",
    tabLabel: "The Brief",
    date: "2026-10-30",
    title: "Managing media campaigns: the team and the brief",
    highlight: "the brief",
    speakers: "Madina Kalyayeva",
    org: "ESSEC Business School",
    summary:
      "Who does what in a media team and how AI is changing each role, why the brief is the most important document in a campaign, and an agency case: M&C Saatchi’s B2B campaign for WWF Singapore’s Together Possible @ Work.",
    slides: "slides/2026-10-30-media-brief.pdf",
    takeaways: [
      { title: "Four roles, all changing", text: "The strategist owns the objective and the big idea. Buyers and traders set goals and guardrails for Advantage+, Performance Max, Smart+ and LinkedIn Accelerate. Analysts move to incrementality tests and mix models. Managers add AI governance." },
      { title: "The brief comes first", text: "It sets objectives, budget, dates, audience and business KPIs so every team works towards the same goal. If it is unclear, or you spot an opportunity outside it, send the client a reverse brief." },
      { title: "What a 2026 brief adds", text: "First-party data and conversion signals, how much creative the AI needs, the measurement plan, rules for AI use and privacy (Singapore’s PDPA), and how the brand should show up in AI answers. AI drafts; humans decide." },
      { title: "B2B buyers start with AI", text: "94% of B2B buyers use AI chatbots while buying, and a typical purchase involves 13 internal stakeholders and 9 external influencers. The WWF plan used Meta, LinkedIn and Google Search over 12 weeks." }
    ],
    games: [
      {
        type: "match",
        title: "Who does what?",
        intro: "Match each role or document to what it does.",
        pairs: [
          ["Strategist", "Owns the objective and big idea; picks channels and budgets"],
          ["Buyer / trader", "Buys placements and sets guardrails for automated campaigns"],
          ["Analyst", "Tracks performance and runs incrementality tests and mix models"],
          ["Manager", "Runs timelines, budgets and stakeholders, plus AI governance"],
          ["Media brief", "The starting document: objectives, budget, dates, audience, KPIs"],
          ["Reverse brief", "Sent back to the client when the brief is unclear"]
        ]
      },
      {
        type: "sort",
        title: "AI or human?",
        intro: "Who should own each task, according to the session?",
        buckets: ["AI can do it", "Humans own it"],
        items: [
          ["Spotting gaps and risks in a draft brief", 0],
          ["Shifting money between ad sets day to day", 0],
          ["Summarising research into an audience brief", 0],
          ["Setting the campaign objective and big idea", 1],
          ["Setting budgets and guardrails", 1],
          ["Approving where AI may be used and how it’s disclosed", 1]
        ]
      },
      {
        type: "quiz",
        title: "Quick check",
        intro: "Six questions from the session.",
        questions: [
          { q: "The client’s brief is vague. What should the media team do?", options: ["Guess and start buying", "Send a reverse brief to confirm objectives", "Ask the AI to decide"], answer: 1, why: "A reverse brief confirms objectives, requirements and alignment before money is spent." },
          { q: "What share of B2B buyers use AI chatbots during their buying journey?", options: ["24%", "53%", "94%"], answer: 2, why: "GenAI search is now where B2B research starts. 53% is how often procurement is a decision-maker." },
          { q: "How many people are typically involved in one B2B purchase?", options: ["1 decision-maker", "13 internal stakeholders and 9 external influencers", "About 3 people"], answer: 1, why: "So give HR, finance and procurement each content they can use." },
          { q: "Who decides the objectives, budget and big idea?", options: ["The platform’s AI", "The team and the client", "Whoever writes the first draft"], answer: 1, why: "AI drafts and stress-tests; humans decide." },
          { q: "Which channels did the WWF Together Possible @ Work plan use?", options: ["TikTok and Snapchat", "Meta, LinkedIn and Google Search", "TV and radio"], answer: 1, why: "Chosen to match senior decision-makers’ media habits." },
          { q: "How much did job postings asking for “AI agent” skills grow in 2025?", options: ["+87%", "+587%", "+1,587%"], answer: 2, why: "New roles include creative-automation specialists, data engineers and measurement leads." }
        ]
      }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: "audience-insights",
    stuck: "Size the market with research tools, size the reachable audience with platform tools, and let the AI find the people inside it.",
    notes: "Insight versus size finally clicked: one tells you who the audience is, the other how many you can reach. Synthetic audiences sound exciting, but the reminder to check the proof is the part I will keep.",
    topics: ["Planning", "LinkedIn"],
    num: "05",
    tabLabel: "Audience & LinkedIn",
    date: "2026-11-13",
    title: "Audience insights, media planning and LinkedIn",
    highlight: "Audience insights",
    speakers: "Madina Kalyayeva, with guest Cindy Leong",
    org: "LinkedIn",
    summary:
      "How media planners understand an audience before spending a dollar: strategy versus plan, insights versus audience size, the free and AI-powered tools to do it, and the principles behind investment decisions. Guest session from LinkedIn on the shift from SEO to GEO.",
    slides: "slides/2026-11-13-audience-linkedin.pdf",
    takeaways: [
      { title: "Strategy, then plan", text: "The media strategy is the high-level how, where and when. The media plan is the tactical execution: specific platforms, budget split and timing." },
      { title: "Insight versus size", text: "Insights are qualitative, from research tools like GWI and Nielsen and site analytics like GA4. Audience size is quantitative, from the platforms where you will buy, such as Meta, DV360 and TikTok." },
      { title: "AI speeds up research", text: "Deep research agents draft audience briefs in minutes and synthetic audiences answer surveys in hours (Aveeno cut a brief from 30 days to 3). Always check the sources and the proof." },
      { title: "Invest for quality", text: "Four principles guide spend: annual ROI, customer quality, designing to learn and long-term incrementality. A customer who buys again is worth more than the first sale suggests." }
    ],
    games: [
      {
        type: "sort",
        title: "Insight or size?",
        intro: "Does each source give you audience insight or audience size?",
        buckets: ["Audience insight (qualitative)", "Audience size (quantitative)"],
        items: [
          ["GWI survey on attitudes and interests", 0],
          ["Nielsen market research", 0],
          ["GA4 behaviour on your own site", 0],
          ["Meta Ads Manager reach estimate", 1],
          ["LinkedIn Campaign Manager forecast", 1],
          ["Google Keyword Planner forecast", 1]
        ]
      },
      {
        type: "order",
        title: "Audience mining",
        intro: "Order the audience-mining flow from the session.",
        steps: [
          "Get the target audience from the client, or via a reverse brief",
          "Answer key questions to inform channels, targeting and ad types",
          "Build a proxy audience with attributes in market-insight tools",
          "Build a proxy audience with attributes in the buying platforms",
          "Size the reachable audience and let the platform AI find people in it"
        ]
      },
      {
        type: "match",
        title: "Planning vocabulary",
        intro: "Match each term to its meaning.",
        pairs: [
          ["Media strategy", "The high-level how, where and when"],
          ["Media plan", "Specific platforms, budget split and timing"],
          ["Annual ROI", "Return over a year, balancing quick wins and long-term goals"],
          ["Customer quality", "Some customers are worth more than their acquisition cost suggests"],
          ["Design to learn", "Building the plan as a series of tests"],
          ["Synthetic audience", "AI “twins” of consumers that answer surveys"]
        ]
      },
      {
        type: "quiz",
        title: "Quick check",
        intro: "Five questions from the session.",
        questions: [
          { q: "On LinkedIn, what is the minimum audience to serve ads, and what’s recommended?", options: ["30 and 500", "300 minimum, 50,000+ recommended", "1,000 minimum, 1M recommended"], answer: 1, why: "Campaign Manager shows estimated members as you build the audience." },
          { q: "What must you set first when building a LinkedIn audience?", options: ["Job title", "Location", "Company size"], answer: 1, why: "Location is required." },
          { q: "With Meta’s Advantage+ audience, what are age, interests and lookalikes?", options: ["Strict limits", "Suggestions the AI can go beyond", "Ignored completely"], answer: 1, why: "So the estimate shows the broad reachable pool, not a tight segment." },
          { q: "Aveeno used synthetic audience research to cut a strategy brief from…", options: ["30 days to 3", "3 days to 3 hours", "1 year to 1 month"], answer: 0, why: "Fast, but Pew found AI twins can flatten opinions, so check the proof." },
          { q: "Facebook IQ has a new name. What is it?", options: ["Meta Insights", "Meta Foresight", "Think with Meta"], answer: 1, why: "Also: Think with Google moved to business.google.com and Semrush is now part of Adobe." }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "budget-allocation",
    stuck: "Average ROI tells you what a channel did; marginal ROI tells you what the next dollar will do.",
    notes: "The 60/20 law surprised me, because I had always assumed 80/20. It means light buyers matter more than I thought and reach is not a vanity metric. Building the budget simulator on this page is how I made marginal ROI stick.",
    topics: ["Measurement", "Planning"],
    num: "06",
    tabLabel: "Budget & Measurement",
    date: "2026-11-20",
    title: "Budget allocation to maximise impact",
    highlight: "Budget allocation",
    speakers: "Madina Kalyayeva, with guest Vitaliy Che",
    org: "Cape.io",
    summary:
      "How to split a media budget so every dollar works: designing plans to learn, measuring what ads actually caused, balancing always-on and pulse campaigns, and planning for the next dollar with marginal ROI. Guest session from Cape.io on what they see across APAC in 2026 and what’s coming in 2027.",
    slides: "slides/2026-11-20-budget-measurement.pdf",
    takeaways: [
      { title: "Every channel saturates", text: "Past a channel’s saturation point, extra spend buys little new audience and each customer costs more. Look at the marginal cost, not just the average." },
      { title: "The measurement triangle", text: "Marketing mix modelling shows the big picture, incrementality tests show what the ads caused, and attribution guides day-to-day tweaks but leans to the last click. Use all three." },
      { title: "Always-on, then pulses", text: "Algorithms like stability: Meta’s learning phase needs about 50 optimisation events in 7 days. Keep a steady always-on base and add pulses for launches and sales on top." },
      { title: "Plan for the next dollar", text: "Average ROI says what a channel did; marginal ROI says what the next dollar will do. Shift budget until marginal returns are roughly equal, and remember the heaviest 20% of buyers bring 50–60% of sales, not 80%." }
    ],
    games: [
      {
        type: "budget",
        title: "Budget simulator",
        intro: "You have S$100,000. Move money between channels until the next S$5,000 earns about the same everywhere. The response curves are hypothetical.",
        total: 100000,
        step: 5000,
        currency: "S$",
        channels: [
          { name: "Paid search", k: 1000, start: 20000 },
          { name: "Meta", k: 600, start: 20000 },
          { name: "LinkedIn", k: 250, start: 40000 },
          { name: "Online video", k: 350, start: 20000 }
        ]
      },
      {
        type: "sort",
        title: "Which campaign type?",
        intro: "Sort each description into always-on, pulse or brand.",
        buckets: ["Always-on", "Pulse", "Brand building"],
        items: [
          ["Steady engagement through the middle and bottom of the funnel", 0],
          ["Keeps the algorithm learning and the brand present", 0],
          ["A burst for a product launch", 1],
          ["Extra spend for a seasonal sale", 1],
          ["Builds an emotional connection with the audience", 2],
          ["Sets the brand apart for the long term", 2]
        ]
      },
      {
        type: "match",
        title: "Measurement terms",
        intro: "Match each term to what it tells you.",
        pairs: [
          ["Marketing mix modelling", "The big picture across all channels, online and offline"],
          ["Incrementality test", "Whether the ad actually caused the sale"],
          ["Attribution", "Fast day-to-day optimisation, biased to the last click"],
          ["Marginal ROI", "What the next dollar spent will return"],
          ["iROAS", "Revenue the ads caused, not just revenue that followed"],
          ["Directional insight", "Early guidance from trends and similar cases when you have no history"]
        ]
      },
      {
        type: "quiz",
        title: "Quick check",
        intro: "Six questions from the session.",
        questions: [
          { q: "Channel A: ROI 4.0, marginal ROI 1.2. Channel B: ROI 2.5, marginal ROI 2.8. Where should the next S$10,000 go?", options: ["Channel A — higher ROI", "Channel B — higher marginal ROI", "Split it evenly"], answer: 1, why: "A looks better on average, but B earns more on the next dollar." },
          { q: "How many optimisation events does Meta’s learning phase need?", options: ["About 5 in a day", "About 50 in 7 days", "About 500 in a month"], answer: 1, why: "Big edits restart it, so avoid switching campaigns on and off." },
          { q: "What share of sales do the heaviest 20% of buyers usually deliver?", options: ["About 80%", "About 50–60%", "About 20%"], answer: 1, why: "The 60/20 law: about half of sales come from light buyers, so reach still matters." },
          { q: "Google cut the minimum budget for incrementality (lift) tests to…", options: ["US$500", "US$5,000", "US$100,000"], answer: 1, why: "It used to be around US$100K." },
          { q: "What was the average Google Search cost per click in the 2026 benchmarks?", options: ["US$0.90", "US$5.42", "US$38"], answer: 1, why: "With a 6.64% CTR. Around US$38 was LinkedIn’s indicative CPM." },
          { q: "When is directional insight most useful?", options: ["When you have years of campaign data", "When there’s no history, so you learn from trends and similar cases", "Only after the campaign ends"], answer: 1, why: "Treat it as a hypothesis to test, not a fact." }
        ]
      }
    ]
  },
  /* ------------------------------------------------------------------ */
  {
    id: "geo-china",
    stuck: "In GEO, you are either mentioned or invisible.",
    notes: "I already ask AI instead of searching, so GEO felt personal. China’s one job per platform was the other big shift: you don’t translate a Meta plan, you rebuild the journey across RED, Douyin and WeChat.",
    topics: ["GEO", "China"],
    sourceNote: "Converted from PowerPoint to PDF; hidden slides are not included.",
    num: "07",
    tabLabel: "GEO & China",
    date: "2026-11-27",
    title: "GEO and China’s social ecosystem",
    highlight: "GEO",
    speakers: "Madina Kalyayeva",
    org: "ESSEC Business School",
    summary:
      "How generative engine optimisation gets a brand named inside AI answers, then a tour of China’s separate internet: one job per platform across RED, Douyin, WeChat, Weibo, Bilibili and Kuaishou, plus KOLs, KOCs, livestreaming and the rules of the game.",
    slides: "slides/2026-11-27-geo-china.pdf",
    takeaways: [
      { title: "From searching to asking", text: "People now ask one question and accept the answer. With an AI summary on the page, users click a result 8% of the time instead of 15%. In GEO you are either mentioned or invisible." },
      { title: "The GEO playbook", text: "Say clearly what you are and who it’s for, use your audience’s real language, make the site easy for AI to read, answer questions directly, build trusted mentions off-site, and keep everything consistent and fresh." },
      { title: "One job per platform", text: "In China, RED is for discovering and searching, Douyin for entertaining and converting, WeChat for retaining and transacting, Weibo for amplifying, Bilibili for credibility and Kuaishou for trust at scale." },
      { title: "Don’t translate, rebuild", text: "Copying a Meta plan doesn’t work. Own the customer through private traffic and brand-run livestreams, entertain rather than interrupt, and treat cultural sign-off as risk management." }
    ],
    games: [
      {
        type: "match",
        title: "One job per platform",
        intro: "Match each Chinese platform to its main job.",
        pairs: [
          ["Xiaohongshu (RED)", "Discover and search: the lifestyle search engine"],
          ["Douyin", "Entertain and convert: short video, livestreams, shopping"],
          ["WeChat", "Retain and transact: CRM, mini-programs, payments"],
          ["Weibo", "Amplify and monitor: news, celebrities, crises"],
          ["Bilibili", "Earn credibility: long-form expert content for Gen Z"],
          ["Kuaishou", "Build trust at scale, strongest in smaller cities"]
        ]
      },
      {
        type: "sort",
        title: "SEO or GEO?",
        intro: "Sort each goal or signal into SEO or GEO.",
        buckets: ["SEO", "GEO"],
        items: [
          ["Rank high on a results page", 0],
          ["Win a click to your website", 0],
          ["Keywords, links and technical health", 0],
          ["Be named and cited in the AI’s answer", 1],
          ["Win a mention, often with no click", 1],
          ["Clarity, consistency and third-party validation", 1]
        ]
      },
      {
        type: "order",
        title: "The GEO playbook",
        intro: "Put the six steps of the GEO playbook in order.",
        steps: [
          "Clarify the positioning: what you are, who it’s for, your USP",
          "Use real audience language from reviews, Reddit and sales calls",
          "Make the website easy to read, with structured data that matches",
          "Answer the questions: FAQs, comparisons, stats and sources",
          "Strengthen off-site presence: press, reviews, creators",
          "Align everywhere and keep it fresh"
        ]
      },
      {
        type: "quiz",
        title: "Quick check",
        intro: "Six questions from the session.",
        questions: [
          { q: "When Google shows an AI summary, how often do users click a result?", options: ["8% of the time, vs 15% without", "50% of the time", "Just as often as before"], answer: 0, why: "Only 1% click a link inside the summary itself." },
          { q: "What is the unit of success in GEO?", options: ["A #1 ranking", "A mention or recommendation inside the answer", "A backlink"], answer: 1, why: "The question moved from “how do I rank?” to “would AI choose me?”." },
          { q: "In one 2026 study, how often did AI get brand comparison prompts right?", options: ["18.8% of the time", "62% of the time", "95% of the time"], answer: 0, why: "Errors came from stale sources, so audit what AI says about you." },
          { q: "What is a KOC?", options: ["A celebrity with huge reach", "An everyday user with a small, trusted following", "A brand’s own account"], answer: 1, why: "Key opinion consumers drive credibility and search presence on RED." },
          { q: "How many RED notes did Perfect Diary seed through micro-creators and KOCs?", options: ["About 1,100", "About 11,000", "About 110,000"], answer: 2, why: "It sold RMB100M in 13 minutes on Double 11 2019, but faded when paid traffic got expensive." },
          { q: "Which western services are unavailable in mainland China?", options: ["Google, Meta, YouTube and X", "Only TikTok", "None of them"], answer: 0, why: "Brands have to build on Chinese platforms with different rules and partners." }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "luxury-china",
    stuck: "Exclusivity is moving from scarcity of access to scarcity of intimacy.",
    notes: "I liked that the answer to “is digital bad for luxury?” was not yes or no. Louis Vuitton, Chanel and LOEWE each protect rarity differently, and LOEWE letting fans design their own ticket in LINE is the idea I would borrow.",
    topics: ["Luxury", "China"],
    num: "08",
    tabLabel: "Luxury & China pt 2",
    date: "2026-12-04",
    title: "Digital without dilution: luxury and social platforms in Asia",
    highlight: "Digital without dilution",
    speakers: "Madina Kalyayeva",
    org: "ESSEC Business School",
    summary:
      "The rest of China’s ecosystem (Weibo, Bilibili, Kuaishou and how foreign brands get in), then the luxury paradox: how brands stay rare, slow and meaningful on platforms that reward fast, frequent and loud. Cases from Louis Vuitton, Chanel and LOEWE.",
    slides: "slides/2026-12-04-luxury-china.pdf",
    takeaways: [
      { title: "The rest of the ecosystem", text: "Weibo is China’s public square (561M monthly users), Bilibili is Gen Z’s long-form community (average age 26.5), and Kuaishou runs trust-based commerce, with 58% of users in tier-3 and smaller cities." },
      { title: "Luxury’s paradox", text: "Social media made luxury more visible and less mysterious: unboxings, dupes and “is it worth it?” debates. Gucci cut some prices by 30% after 13 quarters of falling sales." },
      { title: "A new kind of exclusivity", text: "Old exclusivity was scarcity of access: price, few doors, being there. New exclusivity is scarcity of intimacy: being known by name, co-creating, and access by invitation or appointment." },
      { title: "Three ways to resolve it", text: "Louis Vuitton is access-led (reservations via its WeChat mini program), Chanel is restraint-led (no online fashion sales) and LOEWE is participation-led (fans co-design inside LINE)." }
    ],
    games: [
      {
        type: "sort",
        title: "Old or new exclusivity?",
        intro: "Sort each idea into the old or the new kind of exclusivity.",
        buckets: ["Old: scarcity of access", "New: scarcity of intimacy"],
        items: [
          ["Few people can afford it", 0],
          ["Few doors and no e-commerce", 0],
          ["You had to be there to know", 0],
          ["Known by name, not by segment", 1],
          ["Co-create and personalise", 1],
          ["Access by invitation or appointment", 1]
        ]
      },
      {
        type: "match",
        title: "Which platform leads?", glossary: false,
        intro: "Suggested answers to the class “Quick check”, using one job per platform.",
        pairs: [
          ["Xiaohongshu (RED)", "A French skincare brand wants young Shanghai women to discover and trust a serum"],
          ["WeChat", "A luxury watch brand keeps VIC clients engaged between boutique visits"],
          ["Douyin", "A snack brand wants to sell 1 million packs in 1 week"],
          ["Weibo", "A sportswear brand rides the national mood during the Olympics"],
          ["Bilibili", "A game studio builds a loyal community 2 years before launch"],
          ["Kuaishou", "A brand wants trusted livestream selling in smaller cities"]
        ]
      },
      {
        type: "match",
        title: "Luxury cases",
        intro: "Match each brand or platform to its role.",
        pairs: [
          ["Louis Vuitton", "Access-led: open the door, control the queue with reservations"],
          ["Chanel", "Restraint-led: no online fashion sales, yes to culture"],
          ["LOEWE", "Participation-led: fans co-design their own ticket in LINE"],
          ["Instagram", "The brand window: curated, aspirational storytelling"],
          ["TikTok", "The culture engine, where wit beats polish"],
          ["YouTube", "Depth and craft: long-form films and live shows"]
        ]
      },
      {
        type: "quiz",
        title: "Quick check",
        intro: "Six questions from the session.",
        questions: [
          { q: "How much did Gucci cut the price of its small crystal Padlock bag in France?", options: ["About 10%", "About 30%, from €3,500 to €2,450", "About 60%"], answer: 1, why: "Kering called it limited, but it followed 13 quarters of falling sales." },
          { q: "How do visitors book the exhibition at The Louis in Shanghai?", options: ["Walk in any time", "Through the “My LV” WeChat mini program, in one-hour sessions", "Only via Instagram DMs"], answer: 1, why: "Open to everyone, but access is controlled: scarcity by appointment." },
          { q: "What does Chanel not sell online?", options: ["Fragrance", "Ready-to-wear and handbags", "Eyewear"], answer: 1, why: "Online is limited to fragrance, beauty and eyewear; fashion stays a boutique experience." },
          { q: "Where did LOEWE’s Crafted World in Tokyo run its digital guide and tickets?", options: ["WeChat", "LINE", "Snapchat"], answer: 1, why: "Ticket-holders designed their own Tool Bag, which became their unique ticket image." },
          { q: "How many monthly users does Weibo have?", options: ["About 56M", "About 561M", "About 1.4B"], answer: 1, why: "254M daily. Hot search makes it the place where things blow up, good or bad." },
          { q: "What does an overseas brand pay per year for a RED Professional Account?", options: ["CNY600", "US$99", "Nothing"], answer: 0, why: "US$99 a year is a verified WeChat Service Account. Running RED ads needs a Chinese entity or agency." }
        ]
      }
    ]
  }

  /* ====================== TEMPLATE — copy below ======================
  ,{
    id: "short-id-no-spaces",
    num: "09",
    topics: ["Topic"],
    stuck: "The one sentence you want to remember.",
    notes: "Two or three sentences in your own words: what changed in how you think.",
    tabLabel: "Short Tab Name",
    date: "2026-11-20",
    title: "Full session title",
    highlight: "word from title",
    speakers: "Speaker Name",
    org: "Role, Company",
    summary: "Two or three sentences on what the session was about.",
    slides: "slides/2026-11-20-file-name.pdf",
    takeaways: [
      { title: "Idea 1", text: "One or two sentences." },
      { title: "Idea 2", text: "One or two sentences." },
      { title: "Idea 3", text: "One or two sentences." },
      { title: "Idea 4", text: "One or two sentences." }
    ],
    games: [
      { type: "quiz", title: "Quick check", intro: "…",
        questions: [
          { q: "Question?", options: ["A", "B", "C"], answer: 0, why: "Explanation." }
        ] },
      { type: "match", title: "Match it", intro: "…",
        pairs: [ ["Term", "Meaning"], ["Term", "Meaning"], ["Term", "Meaning"] ] },
      { type: "order", title: "Put it in order", intro: "…",
        steps: [ "First", "Second", "Third", "Fourth" ] }
    ]
  }
  ==================================================================== */
];
