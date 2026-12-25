/*
 * English UI text. DRAFT: written for foreign prospects, to be reviewed before
 * englishPublished is switched on in lib/i18n.ts.
 * Must have exactly the same keys as dictionaries/vi.ts (TypeScript checks it).
 */
import type { Dictionary } from './vi'

const en: Dictionary = {
  meta: {
    siteTitle: 'LITADA Consulting | Digital transformation, enterprise architecture, PMO and AI advisory',
    siteDescription:
      'Digital transformation consultancy in Ho Chi Minh City, Vietnam: enterprise architecture, PMO, AI, ERP and omnichannel for enterprises and SMEs, plus hands-on training through LITADA Academy.',
    serviceCatalog: 'Consulting services',
    areaServed: 'Vietnam and Southeast Asia'
  },

  nav: {
    services: 'Services',
    solutions: 'Solutions',
    academy: 'Academy',
    about: 'About',
    contact: 'Contact'
  },
  header: {
    mainNav: 'Main',
    cta: 'Talk to us',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Choose language'
  },
  footer: {
    nav: 'Footer'
  },
  breadcrumb: {
    label: 'Breadcrumb',
    home: 'Home'
  },

  pages: {
    services: {
      metaTitle: 'Digital transformation consulting services',
      metaDescription:
        'Six consulting practices from LITADA: strategy, enterprise architecture, PMO, AI, omnichannel and ERP, with short fixed-scope engagements to get started.',
      title: 'Digital transformation consulting',
      intro:
        'We start from the business problem, define the right architecture and stay involved until the systems are running. Advice that ties together governance, technology and people.',
      faqDescription: 'Questions companies usually ask when choosing a consulting partner.'
    },
    solutions: {
      metaTitle: 'Solutions with technology partners',
      metaDescription:
        'Omnichannel & CX, Data & BI and AI solutions: LITADA clarifies requirements, designs the architecture and governs delivery together with technology partners.',
      title: 'Solutions with technology partners',
      intro:
        'LITADA clarifies what you need, designs the architecture and governs delivery. Technology partners provide the platform that fits each problem.'
    },
    academy: {
      metaTitle: 'LITADA Academy: digital transformation training',
      metaDescription:
        'LITADA Academy: training in digital transformation, AI, PMO and enterprise architecture for executives, SMEs and students, built on real cases and hands-on projects.',
      title: 'LITADA Academy: training that gets work done',
      intro:
        'Programs for enterprises, SMEs and universities. Each course moves from industry knowledge to real company cases, a hands-on project and a final presentation.',
      faqDescription: 'What participants and companies usually ask about LITADA Academy.'
    },
    about: {
      metaTitle: 'About us',
      metaDescription:
        'LITADA Consulting is a digital transformation consultancy in Ho Chi Minh City, working directly with leadership and coordinating a network of specialists under one point of contact.',
      title: 'From strategy to delivery',
      intro:
        'LITADA is a digital transformation consultancy based in Ho Chi Minh City, Vietnam. We work with companies from choosing the right problem and designing the architecture through to systems in production.'
    },
    contact: {
      metaTitle: 'Contact us',
      metaDescription:
        'Contact LITADA Consulting to discuss your digital transformation, PMO, AI or ERP challenge. Email it@litada.com. Based in Ho Chi Minh City, working with clients online.',
      title: 'Contact us',
      intro:
        'Tell us briefly what your company is facing. LITADA will get back to you to set up a call and suggest a suitable approach. We work in English and Vietnamese.'
    }
  },

  video: {
    titleStart: 'The right technology, built the right way,',
    titleAccent: 'without wasted budget.',
    description:
      'LITADA advises companies in Vietnam on digital transformation, systems architecture, project management and AI. Watch this {length} video to see how we work.',
    lengthFormat: '{m} min {s} s',
    ctaPrimary: 'Send us your challenge',
    ctaSecondary: 'What is your company facing?',
    regionLabel: 'LITADA introduction video',
    watch: 'Watch video',
    withVoice: 'With narration, sound on recommended',
    withoutVoice: 'With music and captions',
    unmute: 'Turn sound on',
    mute: 'Mute',
    pause: 'Pause',
    replay: 'Replay',
    play: 'Play',
    scenesLabel: 'Scenes',
    goToScene: 'Go to scene {n}: {label}',
    subtitlesOff: 'Hide captions',
    subtitlesOn: 'Show captions',
    captionWithVoice: 'Video with narration and music. Use the speaker icon to mute and the captions icon to hide text.',
    captionWithoutVoice: 'Video with background music and captions. Use the speaker icon to mute.',
    creditVieneu: 'AI voice "{voice}" generated with VieNeu-TTS (Apache 2.0 license).',
    creditPiper: 'Voice generated with Piper, using a model trained on the VAIS-1000 dataset (CC BY 4.0 license).',
    creditKokoro: 'AI voice "{voice}" generated with Kokoro (Apache 2.0 license).',
    // Captions, and the text of the English voiceover: after editing, rerun scripts/generate-voiceover-english.ts.
    captions: [
      {
        label: 'The problem',
        narration:
          'Many companies have invested heavily in technology. Yet their systems are still disconnected, projects drag on, and departments still report different numbers.'
      },
      {
        label: 'The cause',
        narration:
          'The cause is rarely the software. It is that the business problem was not made clear before the technology was chosen.'
      },
      {
        label: 'LITADA',
        narration:
          'LITADA Consulting is a digital transformation consultancy in Ho Chi Minh City. We work in three steps: choose the right problem, design the right structure, and put it into practice.'
      },
      {
        label: 'Architecture',
        narration:
          'Before recommending any solution, we look at the business through six architecture layers: business, process, data, application, integration and infrastructure.'
      },
      {
        label: 'Services',
        narration:
          'From there, LITADA advises in six areas: transformation strategy, enterprise architecture, project governance, AI, omnichannel customer experience and ERP systems.'
      },
      {
        label: 'Vendor selection',
        narration:
          'When you need to choose a vendor, LITADA sits on your side of the table: we clarify requirements, have vendors demo real scenarios, and score them transparently before you sign.'
      },
      {
        label: 'Working together',
        narration:
          'Projects go through six steps, from assessment to handover, with one accountable point of contact. When deep expertise is needed, we bring in our specialist network and train your team to run things themselves.'
      },
      {
        label: 'Getting started',
        narration:
          'You do not need to start with a big project. A two to four week assessment sprint is enough to see the bottlenecks, the AI use cases worth prioritising, and a transformation roadmap.'
      },
      {
        label: 'Contact',
        narration:
          'Send LITADA the challenge your company is facing, and we will suggest the right approach. LITADA Consulting: start with a real problem.'
      }
    ],
    scenes: {
      problem: {
        title: 'Investing in technology, but not seeing results',
        items: [
          'Disconnected systems',
          'Projects that drag on',
          'The same data entered in many places',
          'Departments reporting different numbers'
        ]
      },
      cause: {
        title: 'The problem is the order',
        wrongLabel: 'Technology first',
        wrong: ['Pick software', 'Implement', 'Discover the problem'],
        rightLabel: 'Problem first',
        right: ['Clarify the problem', 'Design the architecture', 'Choose technology', 'Get results']
      },
      who: {
        intro: 'LITADA Consulting, digital transformation advisory in Ho Chi Minh City, Vietnam'
      },
      architecture: {
        title: 'See the whole picture before recommending anything',
        text: 'Six architecture layers, from business model down to infrastructure, so solutions stop being patchwork.'
      },
      services: {
        title: 'Six consulting practices'
      },
      vendor: {
        title: 'Vendor selection, on your side of the table',
        criteria: ['Business fit', 'Total cost of ownership', 'Delivery capability', 'Low risk'],
        options: ['Option A', 'Option B', 'Option C'],
        best: 'Best fit'
      },
      team: {
        title: 'One point of contact, the right expert for each task'
      },
      start: {
        title: 'Start small, see clearly',
        text: 'No need to begin with a large project.',
        duration: '2 to 4 weeks',
        outputs: ['Current-state assessment', 'Biggest bottlenecks', 'AI use cases to prioritise', 'Transformation roadmap']
      },
      contact: {
        title: 'Start with a real problem.',
        cta: 'Send us your challenge'
      }
    }
  },

  hero: {
    lead: 'From strategy to delivered results. LITADA works with companies on digital transformation, architecture, AI and project governance, backed by hands-on training and a network of specialists.',
    explore: 'Explore services',
    contact: 'Talk to us'
  },

  problems: {
    title: 'What is your company dealing with?',
    description: 'Pick the situation closest to yours to see how LITADA can help.',
    helpVia: 'How LITADA helps:',
    unsureTitle: 'Not sure where the problem is?',
    unsureText:
      'Start with a 2 to 4 week assessment (Digital & AI Readiness Sprint). It shows what to prioritise first, so you do not invest in the wrong place.',
    unsureCta: 'See the assessment'
  },

  servicesOverview: {
    titleStart: 'Six digital transformation practices. One goal:',
    titleAccent: 'real results.',
    description:
      'We start from the business problem, define the right architecture and stay with you through delivery. Advice that ties together governance, technology and people.',
    more: 'Learn more'
  },

  capabilities: {
    title: 'Six practices, one goal: real results',
    description:
      'Each practice works on different layers of the business, from the business model down to technology infrastructure.',
    affects: 'works on',
    allLayers: 'all six architecture layers.',
    someLayers: 'the {layers} layers.',
    layersLabel: 'Layers:'
  },

  serviceDetails: {
    title: 'Each service in detail',
    description: 'Signs that you need the service, what LITADA does and what you receive at the end.',
    navLabel: 'Services',
    signs: 'When you need it',
    activities: 'What LITADA does',
    outputs: 'What you get'
  },

  engagement: {
    title: 'Ways to work with us',
    description: 'Choose the format that fits your stage and resources. You can start small and scale up.'
  },

  packages: {
    title: 'Start with a short engagement',
    description:
      'No need to begin with a large project. A short sprint is enough to see the problem clearly, set a roadmap and decide the next step.',
    youGet: 'You get:'
  },

  faq: {
    title: 'Frequently asked questions',
    description: 'What companies usually want to know before the first conversation.'
  },

  solutions: {
    title: 'Three solution areas, one governance model',
    description:
      'LITADA handles advisory, architecture and delivery governance. Technology partners provide the platforms and deep technical capability.',
    litadaTitle: 'LITADA handles',
    litadaText: 'Clarifying requirements, designing the architecture, selecting vendors and governing delivery until go-live.',
    partnerTitle: 'Technology partners handle',
    partnerText: 'CRM and contact center platforms, data, AI, cloud and specialised engineering.'
  },

  solutionDetails: {
    title: 'What each solution area solves',
    description: 'We start from the problem you are facing, then move to the technology components needed.',
    problems: 'Common problems',
    components: 'Solution components',
    role: 'LITADA’s role:'
  },

  responsibility: {
    title: 'Who does what in a solution project',
    description: 'Clear roles from day one, so you always know who is accountable at each stage.',
    caption: 'Roles of the client, LITADA and the technology partner',
    phase: 'Phase'
  },

  vendorSelection: {
    title: 'How LITADA selects vendors with you',
    description: 'A transparent process to compare vendors on the same criteria before you sign a contract.'
  },

  academy: {
    title: 'Training programs',
    description:
      'Industry knowledge, company cases, workshops, mentoring and hands-on projects. Delivered in-house, as SME classes or together with universities.',
    caption: 'LITADA Academy programs',
    program: 'Program',
    audience: 'For',
    for: 'For'
  },

  programDetails: {
    title: 'What each program covers',
    description: 'Each program is tailored to its audience and ends with something participants can actually use.',
    modules: 'Main modules',
    outcome: 'After the course'
  },

  courseFormats: {
    title: 'Formats',
    description: 'The same program can be run in different ways depending on audience and goals.'
  },

  principles: {
    title: 'How we work',
    description: 'Five things LITADA holds to on every engagement, from a short sprint to a multi-year program.'
  },

  processDetails: {
    title: 'What happens at each step',
    description: 'Every step has concrete work and a deliverable, so you always know where the project stands.',
    output: 'Output:'
  },

  expertNetwork: {
    title: 'One point of contact, the right expert for each task',
    domains: 'Areas covered by the network:'
  },

  audience: {
    title: 'Who we work with'
  },

  howWeWork: {
    titleStart: 'One',
    titleAccent: 'connected journey.',
    description:
      'Six steps that follow on from each other. You can start with LITADA at any step, from assessing where you are to training your team.',
    step: 'Step'
  },

  ctaBand: {
    title: 'Start with a real problem.',
    text: 'Tell LITADA what your company is stuck on. We will suggest an approach, scope and delivery model that fit.',
    button: 'Talk to us'
  },

  ctaSection: {
    title: 'Start with a real problem.',
    text: 'Tell LITADA what your company is stuck on. Here is what happens next:',
    orEmail: 'Or email us directly',
    phone: 'Phone',
    zalo: 'Zalo',
    zaloText: 'message LITADA'
  },

  contactPrep: {
    title: 'Preparing for the first conversation',
    description:
      'Optional, but this information helps the conversation get straight to the point. It is fine if you do not have all of it yet.',
    attach: 'Want to send documents? Email them directly to'
  },

  contactForm: {
    name: 'Full name',
    company: 'Company',
    reach: 'Email or phone number (with country code) so LITADA can reply',
    topic: 'Area of interest',
    topicPlaceholder: 'Choose an area',
    extraTopics: ['Training (LITADA Academy)', 'Not sure yet, would like to discuss'],
    message: 'The challenge your company is facing',
    messagePlaceholder: 'For example: we run four projects in parallel but leadership has no single report.',
    submit: 'Send your challenge',
    sending: 'Sending…',
    privacy: 'Your details are only used for LITADA to reply to you about this request.',
    sentTitle: 'Your challenge has been sent to LITADA.',
    sentText: 'LITADA will get back to you via {reach} to arrange a first conversation.',
    sendAnother: 'Send another request',
    invalid: 'Please check: we need your name, a way to reach you and a description of at least 10 characters.',
    busy: 'You have sent several requests in a short time. Please try again in a few minutes, or contact us directly:',
    unavailable: 'We could not send this automatically. Your text is still here; please send it one of these ways:',
    sendEmail: 'Send by email',
    copy: 'Copy text',
    copied: 'Text copied',
    zalo: 'Message on Zalo',
    call: 'Call {phone}',
    inbox: 'Inbox: {email}',
    mailSubject: '[{topic}] Consulting request from {from}',
    mailName: 'Name',
    mailCompany: 'Company',
    mailReach: 'Reply to',
    mailTopic: 'Area of interest'
  },

  quickContact: {
    zaloLabel: 'Message LITADA on Zalo',
    callLabel: 'Call LITADA {phone}',
    call: 'Call now'
  },

  blueprints: {
    titleStart: 'Architecture drawings,',
    titleAccent: 'before the first line of code.',
    description:
      'Six reference models LITADA uses to see the problem clearly together with the client. Every project gets its own drawings, based on how the company actually works.',
    tabsLabel: 'Choose a drawing',
    useWhen: 'Useful when your company',
    caption: 'Reference models written by LITADA to illustrate the approach, not diagrams of a specific client.',
    swipe: 'Swipe sideways to see the whole drawing.',
    gate: 'Approval gate:',
    gateNote: 'Each ◆ is an approval gate: the project only moves on once the client agrees.',
    items: [
      {
        label: 'Enterprise architecture',
        title: 'From strategy to infrastructure, on one map',
        summary:
          'Six architecture layers connect business goals with processes, data, applications and infrastructure, so every technology investment can answer one question: which goal does it serve?',
        useWhen: ['Has many disconnected systems', 'Is about to make a large technology investment', 'Needs a multi-year roadmap'],
        linkLabel: 'Enterprise Architecture service'
      },
      {
        label: 'Systems architecture',
        title: 'How the systems talk to each other',
        summary:
          'From customer channels through the access layer, business services, integration and data down to infrastructure. Security and operations are designed in from the start, not added at the end.',
        useWhen: ['Is connecting CRM, ERP and sales channels', 'Is replacing legacy systems', 'Needs to review a vendor’s technical proposal'],
        linkLabel: 'ERP & Enterprise Systems service'
      },
      {
        label: 'Product architecture',
        title: 'The building blocks of a digital product',
        summary:
          'Separate what users see, the business modules and the shared services, so teams can build in parallel and the product can grow without a rewrite.',
        useWhen: ['Is building an app, online store or customer portal', 'Is scoping a first release', 'Is deciding whether to buy or build'],
        linkLabel: 'Omnichannel & CX service'
      },
      {
        label: 'Data architecture',
        title: 'From source data to decisions',
        summary:
          'Data is collected from each system, cleaned through storage zones and given shared metric definitions before it serves reports, analytics and AI.',
        useWhen: ['Gets a different number from each department', 'Builds reports by hand in Excel', 'Is preparing data for AI'],
        linkLabel: 'Data & BI solutions'
      },
      {
        label: 'AI architecture',
        title: 'AI at work inside the company, under control',
        summary:
          'Requests are routed to the right agent. Agents use tools and internal knowledge to do the work. People approve the important steps, and every action is logged and measured.',
        useWhen: ['Is looking for AI use cases worth investing in', 'Wants an internal knowledge assistant', 'Needs rules for using AI safely'],
        linkLabel: 'AI & Intelligent Enterprise service'
      },
      {
        label: 'Project management process',
        title: 'Who does what, at which stage',
        summary:
          'Five phases with approval gates between them. The roles of the client, the PMO and the vendors are kept separate, with concrete outputs for every phase.',
        useWhen: ['Often has late or over-budget projects', 'Works with several vendors at once', 'Is setting up a PMO for the first time'],
        linkLabel: 'PMO & Project Excellence service'
      }
    ]
  },

  chat: {
    name: 'LITADA assistant',
    subtitle: 'Demo version, answers from this website',
    welcome: 'Hi! I am the LITADA assistant. What would you like to know?',
    teaser: 'Hi! Which service are you interested in?',
    hideTeaser: 'Hide greeting',
    open: 'Open LITADA assistant',
    close: 'Close LITADA assistant',
    closePanel: 'Close assistant',
    typing: 'The assistant is typing',
    inputLabel: 'Your question',
    placeholder: 'Ask a question, e.g. ERP consulting',
    send: 'Send question'
  },
  notFound: {
    metaTitle: 'Page not found',
    label: 'Error 404',
    title: "The page you're looking for isn't here.",
    description:
      'The address may have a typo, or the page may have moved. Start again from the home page, or pick one of the sections below.',
    youTyped: 'The address you opened',
    home: 'Back to home',
    contact: 'Contact LITADA',
    pagesTitle: 'You may be looking for',
    pages: {
      services: 'Six consulting practices: digital transformation, architecture, PMO, AI, omnichannel and ERP.',
      solutions: 'Solutions organised around the problems companies face.',
      academy: 'Training that builds capability inside your team.',
      about: 'Who LITADA is and how we work.'
    }
  }
}

export default en
