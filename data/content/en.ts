import { firstMeeting } from '@/data/site-data'

import type { Content } from './types'

/**
 * English content, written for international readers. DRAFT: needs review by
 * the LITADA team before lib/i18n.ts sets englishPublished = true.
 */
const en: Content = {
  location: 'Ho Chi Minh City, Vietnam',

  heroTags: [
    'Digital Transformation',
    'Enterprise Architecture',
    'PMO & Project Excellence',
    'AI for Business',
    'Omnichannel & CX',
    'Corporate Training'
  ],

  heroLayers: [
    { title: 'Strategy', desc: 'Pick the right problem' },
    { title: 'Architecture', desc: 'Design the right structure' },
    { title: 'Execution', desc: 'Make it work in practice' }
  ],

  layerNames: {
    business: 'Business',
    process: 'Process',
    data: 'Data',
    application: 'Application',
    integration: 'Integration',
    technology: 'Technology'
  },

  capabilities: [
    {
      title: 'Transformation Consulting',
      name: 'Digital Transformation Strategy',
      description: 'Decide where technology investment should go first, and in what order, to move business results.',
      bullets: [
        'Digital maturity assessment',
        'Technology strategy and transformation roadmap',
        'Technology advisory for the leadership team',
        'Operating model design'
      ]
    },
    {
      title: 'Enterprise Architecture',
      name: 'Enterprise Architecture',
      description:
        'Map business, processes, data, applications and infrastructure so systems stop being patched together.',
      bullets: [
        'Enterprise-wide architecture map',
        'Solution and integration architecture',
        'API and platform landscape',
        'Technology selection advice'
      ]
    },
    {
      title: 'PMO & Project Excellence',
      name: 'PMO & Project Management',
      description: 'Make project progress visible, speed up decisions and keep vendors accountable.',
      bullets: [
        'Set up a PMO, or run one for you on a monthly basis',
        'Health checks and recovery of delayed projects',
        'Programme and vendor management',
        'KPIs, risk and reporting for leadership'
      ]
    },
    {
      title: 'AI & Intelligent Enterprise',
      name: 'AI for the Enterprise',
      description: 'Find the work where AI genuinely helps, roll it out with controls, and measure the results.',
      bullets: [
        'AI readiness assessment',
        'Workshops to find the right AI use cases',
        'Enterprise AI roadmap',
        'Advice on AI assistants and document search'
      ]
    },
    {
      title: 'Omnichannel & Customer Experience',
      name: 'Omnichannel & Customer Experience',
      description:
        'Connect CRM, contact centre, web, app and loyalty programmes into one seamless customer experience.',
      bullets: [
        'Customer journey mapping',
        'CRM and omnichannel architecture',
        'Vendor selection',
        'Implementation oversight'
      ]
    },
    {
      title: 'ERP & Enterprise Systems',
      name: 'ERP & Enterprise Systems',
      description: 'On the client’s side: clarify needs, choose the right ERP and oversee its implementation.',
      bullets: [
        'Process review before buying an ERP',
        'RFP documents and vendor evaluation',
        'PMO for the implementation project',
        'Testing, acceptance and go-live readiness'
      ]
    }
  ],

  packages: [
    {
      duration: '2–4 weeks',
      title: 'Digital & AI Readiness Sprint',
      description: 'For companies that are not sure where their transformation should start.',
      deliverables: [
        'a current-state assessment',
        'the biggest bottlenecks',
        'prioritised AI use cases',
        'a transformation roadmap'
      ]
    },
    {
      duration: '8–12 weeks',
      title: 'PMO Setup Sprint',
      description: 'For companies running many projects without a common way to manage and report on them.',
      deliverables: [
        'a PMO operating model',
        'processes and templates',
        'a KPI and risk dashboard',
        'a reporting rhythm for the executive team'
      ]
    },
    {
      duration: 'By scope',
      title: 'OmniX Blueprint',
      description: 'For companies that want one customer journey across all their channels.',
      deliverables: ['a customer journey map', 'a target architecture']
    },
    {
      duration: 'Monthly',
      title: 'Executive Technology Advisory',
      description: 'Regular technology advice for companies that do not yet need a full-time CIO.',
      deliverables: ['monthly advisory sessions', 'reviews of vendors and solutions']
    }
  ],

  solutionPillars: [
    {
      title: 'Omnichannel & CX',
      desc: 'CRM, contact centre, web/app and loyalty on one consistent customer journey.'
    },
    {
      title: 'Data & BI',
      desc: 'A data platform, dashboards and KPIs for faster, more accurate decisions.'
    },
    {
      title: 'AI Solutions',
      desc: 'AI agents, knowledge AI and automation, each tied to a use case with measurable value.'
    }
  ],

  academyPrograms: [
    {
      audience: 'Companies',
      audienceInline: 'companies',
      title: 'AI for Executives & Managers',
      description: 'From awareness to use cases and an adoption roadmap.'
    },
    {
      audience: 'Companies',
      audienceInline: 'companies',
      title: 'PMO & Project Excellence',
      description: 'Governance, risk and KPIs for a project portfolio.'
    },
    {
      audience: 'SMEs',
      audienceInline: 'SMEs',
      title: 'SME Digital Bootcamp',
      description: 'From strategy and processes to AI, CRM and KPIs.'
    },
    {
      audience: 'Universities',
      audienceInline: 'universities',
      title: 'AI & Digital Career Readiness',
      description: 'Job-ready skills, real projects and career paths.'
    }
  ],

  audiences: [
    { title: 'Large enterprises', desc: 'Architecture, AI, PMO, ERP' },
    { title: 'SMEs and growing companies', desc: 'Digital transformation, AI, ongoing advisory' },
    { title: 'Universities', desc: 'Academy and industry partnership programmes' },
    { title: 'Solution partners', desc: 'Omnichannel, ERP, solution ecosystems' }
  ],

  workSteps: [
    { title: 'Assess', desc: 'Understand where you are' },
    { title: 'Architect', desc: 'Design the right structure' },
    { title: 'Select', desc: 'Choose the right solution' },
    { title: 'Implement', desc: 'Deliver with control' },
    { title: 'Operate', desc: 'Measure and optimise' },
    { title: 'Transfer', desc: 'Train and hand over capability' }
  ],

  contactSteps: [
    {
      title: 'Tell us the problem',
      desc: 'A few lines on what is holding your business back are enough. No documents needed.'
    },
    {
      title: 'First conversation',
      desc: `About ${firstMeeting.minMinutes}–${firstMeeting.maxMinutes} minutes${firstMeeting.online ? ', online' : ''}${firstMeeting.free ? ', free of charge' : ''}, in English. We ask about your context, goals and constraints.`
    },
    {
      title: 'Written proposal',
      desc: 'Approach, scope, timeline and cost in writing. You decide whether to go ahead.'
    }
  ],

  customerProblems: [
    {
      problem: 'Every department has its own numbers',
      symptom: 'Reports are stitched together by hand from spreadsheets, and meetings start by agreeing on the figures.',
      service: 'Enterprise Architecture',
      link: { page: 'solutions', label: 'Data & reporting solutions' }
    },
    {
      problem: 'Lots of software, none of it talks to each other',
      symptom: 'The same data is typed in three places: CRM one way, accounting another, the warehouse a third.',
      service: 'Enterprise Architecture'
    },
    {
      problem: 'Technology projects keep slipping and overrunning',
      symptom: 'Vendors report “on track”, yet go-live keeps moving and nobody can say exactly why.',
      service: 'PMO & Project Excellence'
    },
    {
      problem: 'You want to use AI but don’t know where to start',
      symptom: 'Staff use AI tools in their own ways, with no company direction or common rules.',
      service: 'AI & Intelligent Enterprise'
    },
    {
      problem: 'About to buy an ERP and worried about choosing wrong',
      symptom: 'Quotes differ several times over, every demo looks good, and a fair comparison is hard.',
      service: 'ERP & Enterprise Systems'
    },
    {
      problem: 'Customers arrive through many channels, service is disjointed',
      symptom: 'Website, chat apps, stores and the call centre each keep their own customer list.',
      service: 'Omnichannel & Customer Experience'
    }
  ],

  // Same order as the Vietnamese list (the chat assistant refers to the first five by position).
  faqs: [
    {
      q: 'Is LITADA a fit for smaller companies?',
      a: 'Yes. The Digital & AI Readiness Sprint (2–4 weeks) is for companies unsure where to start, and Executive Technology Advisory is for those that do not yet need a full-time CIO.'
    },
    {
      q: 'How is pricing set?',
      a: 'It depends on the package: some have a fixed duration, others are priced by scope or monthly. After the first conversation, LITADA sends a proposal with a specific scope and cost.'
    },
    {
      q: 'Does LITADA sell software?',
      a: 'No. LITADA advises, designs the architecture and governs implementation. Technology platforms come from partners, and when vendors are evaluated LITADA represents the client, not the vendor.'
    },
    {
      q: 'Can we start with training first?',
      a: 'Yes. LITADA Academy programmes can run in-house for your team, as open classes for SMEs, or in partnership with universities.'
    },
    {
      q: 'What if a project needs expertise LITADA does not have in-house?',
      a: 'LITADA brings in experts and partners from its network while keeping one accountable point of contact and one governance model.'
    },
    {
      q: 'Do you work with companies outside Vietnam?',
      a: 'Yes. We work in English, run meetings online across time zones, and can be on site in Vietnam. We are a good fit for foreign companies operating in Vietnam and for regional teams that need a partner who knows the local vendor landscape.'
    }
  ],

  expertNetwork: {
    summary:
      'LITADA works directly with leadership from the moment the problem is framed. When a project needs deep specialist skills, we bring in the right experts and partners while keeping one governance model and one accountable point of contact.',
    domains: ['CRM', 'Omnichannel', 'ERP', 'Data & AI', 'Cloud', 'Integration', 'Security', 'Training']
  },

  serviceDetails: [
    {
      title: 'Transformation Consulting',
      signs: [
        'You have invested in many systems but the business impact is unclear.',
        'Leadership does not agree on where transformation should start.',
        'Each department picks its own tools, data and processes.'
      ],
      activities: [
        'Interview leaders and teams to assess digital maturity.',
        'Identify bottlenecks and opportunities by business value.',
        'Design the operating model and the role of the technology team.',
        'Build a phased roadmap with a measure for each phase.'
      ],
      outputs: [
        'Current-state assessment report',
        'Prioritised initiative portfolio',
        'Phased transformation roadmap',
        'Target operating model'
      ]
    },
    {
      title: 'Enterprise Architecture',
      signs: [
        'Systems overlap and the same data is entered in several places.',
        'Every new system brings a new integration problem.',
        'There is no big picture to guide technology investment.'
      ],
      activities: [
        'Map the current state across six layers: business, process, data, application, integration and technology.',
        'Design the target architecture and a set of architecture principles.',
        'Define the integration strategy and API platform.',
        'Evaluate and recommend technology options.'
      ],
      outputs: [
        'Enterprise Architecture blueprint',
        'Target architecture and transition roadmap',
        'Application and integration map',
        'Architecture principles'
      ]
    },
    {
      title: 'PMO & Project Excellence',
      signs: [
        'Many projects run in parallel and the executive team lacks one view of them.',
        'Projects run late and over budget without a clear reason.',
        'Vendor commitments and delivery quality are hard to control.'
      ],
      activities: [
        'Set up a PMO model that fits the size of the company.',
        'Standardise processes, templates and the reporting rhythm.',
        'Run health checks and recovery plans for troubled projects.',
        'Manage vendors and risks against agreed KPIs.'
      ],
      outputs: ['PMO operating model', 'Processes and templates', 'KPI and risk dashboard', 'Regular executive reporting']
    },
    {
      title: 'AI & Intelligent Enterprise',
      signs: [
        'You want to apply AI but do not know which use case to start with.',
        'A few teams have tried AI tools but it is hard to scale.',
        'There are concerns about data, security and accountability when using AI.'
      ],
      activities: [
        'Assess readiness across data, people and processes.',
        'Run use-case discovery workshops, scoring ideas by value and feasibility.',
        'Design the roadmap and AI governance principles.',
        'Advise on architecture for AI agents and knowledge AI.'
      ],
      outputs: ['AI readiness report', 'Prioritised use-case portfolio', 'Enterprise AI roadmap', 'AI governance framework']
    },
    {
      title: 'Omnichannel & Customer Experience',
      signs: [
        'Customers repeat their details every time they switch channels.',
        'Customer data is scattered across CRM, call centre, web and app.',
        'The loyalty programme is not linked to behavioural data.'
      ],
      activities: [
        'Map the current and target customer journeys.',
        'Design the architecture for CRM, contact centre and customer data.',
        'Support vendor selection based on clarified requirements.',
        'Govern the rollout together with technology partners.'
      ],
      outputs: [
        'Customer journey map',
        'CX blueprint and target architecture',
        'Vendor selection criteria',
        'Phased implementation plan'
      ]
    },
    {
      title: 'ERP & Enterprise Systems',
      signs: [
        'You are preparing an ERP rollout but the requirements are still unclear.',
        'Vendor proposals are hard to compare.',
        'An ERP project is under way but the go-live risk is high.'
      ],
      activities: [
        'Survey and map current processes.',
        'Write the requirements and the RFP.',
        'Evaluate vendors through scripted demos and weighted criteria.',
        'Run the implementation PMO, coordinate UAT and prepare go-live.'
      ],
      outputs: ['Process map', 'RFP pack', 'Vendor evaluation report', 'UAT checklist and go-live readiness']
    }
  ],

  engagementModels: [
    {
      title: 'Short sprint',
      desc: 'Fixed scope and timeline. Best when you need a fast assessment or a basis for one decision.'
    },
    {
      title: 'Consulting project',
      desc: 'Agreed scope, with delivery milestones and clear acceptance criteria for each phase.'
    },
    {
      title: 'Ongoing advisory',
      desc: 'Monthly, for companies that want a technology advisor alongside leadership without a full-time CIO.'
    },
    {
      title: 'Implementation governance',
      desc: 'LITADA acts as your PMO, or represents you with vendors, throughout the implementation.'
    }
  ],

  serviceFaqs: [
    {
      q: 'Which service should we start with?',
      a: 'If you are not sure where the bottleneck is, start with the Digital & AI Readiness Sprint. Its findings show whether to continue with architecture, a PMO, AI or a specific system.'
    },
    {
      q: 'Does LITADA replace our internal IT team?',
      a: 'No. LITADA works with your IT team, adding strategy, architecture and project governance skills, then hands over so your team can run things themselves.'
    },
    {
      q: 'Can several services be combined in one project?',
      a: 'Yes. Many problems need architecture, a PMO and vendor selection together. LITADA keeps one point of contact and one plan for the whole scope.'
    },
    {
      q: 'Is our company information kept confidential?',
      a: 'Yes. We can sign a non-disclosure agreement (NDA) before discussing your systems, data and business plans in detail.'
    }
  ],

  solutionDetails: [
    {
      title: 'Omnichannel & CX',
      problems: [
        'Customers contact you through many channels, but there is no shared history.',
        'Service staff lack the information they need to handle requests.'
      ],
      components: ['CRM', 'Contact centre', 'Web, app and self-service portal', 'Loyalty', 'Unified customer data'],
      role: 'Design the journey and architecture, choose platforms, and govern integration across channels.'
    },
    {
      title: 'Data & BI',
      problems: [
        'Reports are made by hand and departments’ numbers do not match.',
        'Leaders wait too long for the figures they need to decide.'
      ],
      components: ['Data platform', 'Data sync and cleansing', 'Dashboards and KPIs', 'Data governance'],
      role: 'Define the KPIs to measure, design the data architecture and set data quality rules.'
    },
    {
      title: 'AI Solutions',
      problems: [
        'Staff spend a lot of time searching documents and answering the same questions.',
        'Repetitive manual steps in processes take up headcount.'
      ],
      components: [
        'AI agents for business tasks',
        'Knowledge AI over internal documents',
        'Process automation',
        'AI evaluation and monitoring'
      ],
      role: 'Pick valuable use cases, design AI governance and measure impact once in production.'
    }
  ],

  responsibilityRoles: ['Client', 'LITADA', 'Technology partner'],

  responsibilities: [
    { phase: 'Goals and requirements', roles: ['Approves', 'Leads', 'Not involved'], lead: 1 },
    { phase: 'Architecture design', roles: ['Approves', 'Leads', 'Advises'], lead: 1 },
    { phase: 'Platform selection', roles: ['Decides', 'Leads evaluation', 'Proposes solution'], lead: 1 },
    { phase: 'Configuration and development', roles: ['Participates', 'Oversees', 'Leads'], lead: 2 },
    { phase: 'User acceptance testing (UAT)', roles: ['Leads', 'Coordinates', 'Supports'], lead: 0 },
    { phase: 'Operation and optimisation', roles: ['Leads', 'Measures, advises', 'Technical support'], lead: 0 }
  ],

  vendorSelectionSteps: [
    { title: 'Clarify requirements', desc: 'Business and technical requirements are written down before meeting any vendor.' },
    { title: 'Build the list', desc: 'A long list is narrowed to a short list by size, industry and requirements.' },
    { title: 'RFP', desc: 'Every vendor receives the same requirements and questions, so the comparison is fair.' },
    { title: 'Scripted demos', desc: 'Vendors demonstrate on your own business scenarios, not their standard demo.' },
    { title: 'Weighted scoring', desc: 'Compare functionality, total cost of ownership, delivery capability and risk.' },
    { title: 'Contract negotiation', desc: 'Scope, acceptance milestones and service commitments are made clear before signing.' }
  ],

  programDetails: [
    {
      title: 'AI for Executives & Managers',
      learners: 'executives and middle managers',
      modules: [
        'Generative AI and what businesses can do with it today',
        'Spotting use cases in each department',
        'Data, risk and AI governance',
        'Building an AI adoption roadmap'
      ],
      outcome: 'Each team leaves with a prioritised list of use cases and a first roadmap for their company.'
    },
    {
      title: 'PMO & Project Excellence',
      learners: 'project managers, PMO members and department heads',
      modules: [
        'PMO models and their role in the organisation',
        'Governance and decision rights',
        'Risk and vendor management',
        'Portfolio KPIs and reporting'
      ],
      outcome: 'Templates and dashboards that can be applied straight away to running projects.'
    },
    {
      title: 'SME Digital Bootcamp',
      learners: 'SME owners and management teams',
      modules: [
        'Digital strategy for small companies',
        'Standardising core processes',
        'CRM and customer management',
        'AI for everyday work',
        'KPIs and dashboards'
      ],
      outcome: 'A short-term digital transformation plan for the participant’s own company.'
    },
    {
      title: 'AI & Digital Career Readiness',
      learners: 'final-year students and lecturers',
      modules: [
        'Digital transformation in real companies',
        'AI tools for work',
        'Project and presentation skills',
        'Career paths in digital roles'
      ],
      outcome: 'A hands-on project based on a real business case, presented to an assessment panel.'
    }
  ],

  courseFormats: [
    {
      title: 'In-house for companies',
      desc: 'Content and cases are adapted to your industry, processes and goals.'
    },
    {
      title: 'Open classes for SMEs',
      desc: 'Participants from different companies learn from each other’s problems and grow their network.'
    },
    {
      title: 'University partnerships',
      desc: 'Co-designed modules, workshops or real projects with faculties and lecturers.'
    }
  ],

  academyFaqs: [
    {
      q: 'Can you design a course just for our company?',
      a: 'Yes. In-house courses adapt content, cases and exercises to your industry, processes and goals.'
    },
    {
      q: 'In person or online?',
      a: 'Both work. Workshops and project presentations work best in person; foundation content can be taught online.'
    },
    {
      q: 'Do participants need a technical background?',
      a: 'No. Courses for leaders and SMEs focus on decisions and application, with no programming required.'
    }
  ],

  workStepDetails: [
    {
      title: 'Assess',
      detail: 'Interview leaders and teams, and review current processes, systems and data.',
      output: 'Current-state report and key bottlenecks'
    },
    {
      title: 'Architect',
      detail: 'Define the target state across the six architecture layers and the roadmap to get there.',
      output: 'Target architecture and roadmap'
    },
    {
      title: 'Select',
      detail: 'Clarify requirements, run the RFP and scripted demos, and score vendors with weighted criteria.',
      output: 'Evaluation report and vendor recommendation'
    },
    {
      title: 'Implement',
      detail: 'Run the PMO and track partners’ progress, risks and delivery quality.',
      output: 'Progress reports and timely decisions'
    },
    {
      title: 'Operate',
      detail: 'Measure the agreed indicators and tune processes and configuration after go-live.',
      output: 'KPI dashboard and optimisation plan'
    },
    {
      title: 'Transfer',
      detail: 'Train your team and hand over documents and processes so you can run things yourselves.',
      output: 'Documents, processes and a team that is ready'
    }
  ],

  principles: [
    {
      title: 'On the client’s side',
      desc: 'When solutions are evaluated and chosen, LITADA represents your interests, not the vendor’s.'
    },
    {
      title: 'Problem first, technology second',
      desc: 'Every recommendation starts from a business goal. Technology is chosen only once it is clear what it solves.'
    },
    {
      title: 'Architecture as the foundation',
      desc: 'Looking at the business through six architecture layers avoids patchwork solutions and overlapping systems.'
    },
    {
      title: 'Measured by results',
      desc: 'Every initiative has measures from day one, so leadership knows what the investment delivers.'
    },
    {
      title: 'Capability transfer',
      desc: 'Your team is trained to run things on its own once the project ends.'
    }
  ],

  contactPrep: [
    { title: 'Goals', desc: 'What the company wants to achieve in the next 6 to 12 months.' },
    { title: 'The problem', desc: 'What is stuck, and which teams or customers it affects.' },
    { title: 'Current systems', desc: 'The software, tools and data sources in use today.' },
    { title: 'Timeline and budget', desc: 'Your preferred timeline and expected budget range, if you have one.' },
    { title: 'Decision makers', desc: 'Who will take part and who approves the next steps.' }
  ]
}

export default en
