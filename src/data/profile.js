// ─────────────────────────────────────────────────────────────────────────────
//  PROFILE DATA  —  Edit this file to update your portfolio everywhere at once.
//  Every section below flows into both Newspaper mode and Terminal mode.
// ─────────────────────────────────────────────────────────────────────────────

const PROFILE = {
  // ── Header ─────────────────────────────────────────────────────────────────
  name:         'Happy Patel',
  title:        'Software Engineer & AI Enthusiast',
  location:     'Vadodara, India',
  locationPrev: 'Ex-Mississauga, Canada',
  summary:
    '3+ years experience in full-stack development, platform reliability, and high-scale cloud infrastructure. ' +
    'Expert in Node.js, React.js, GoLang, Python, AWS, and PostgreSQL.',

  // ── Contact ────────────────────────────────────────────────────────────────
  email:    'happy@happypatel.dev',
  github:   'github.com/happypatel',
  linkedin: 'linkedin.com/in/happypatel',
  website:  'happypatel.dev',

  // ── Experience ─────────────────────────────────────────────────────────────
  experience: [
    {
      company:  'Guidewire Software',
      location: 'India',
      role:     'PSE 2',
      period:   'Aug 2025 – Present',
      details: [
        'Identity & Security SME (Okta Pod)',
        'Database SME: 25% PostgreSQL throughput optimization',
        'Engineered Python/Node.js automation — 40% workload reduction',
        'Built AI agentic workflows via AWS Bedrock',
      ],
    },
    {
      company:  'Guidewire Software',
      location: 'Toronto',
      role:     'SDE (Rotation)',
      period:   'Feb 2025 – Jun 2025',
      details: [
        'Core product development in GoLang & Python',
        'AWS Aurora / DynamoDB data architecture',
        'Terraform infrastructure provisioning',
      ],
    },
    {
      company:  'Guidewire Software',
      location: 'Toronto – Mississauga Office',
      role:     'TSE → PSE → PSE 2',
      period:   'Aug 2022 – Aug 2025',
      details: [
        '3 promotions in 36 months',
        'AWS incident resolution & on-call reliability',
        'Managed Dry-run & Production deployments',
        'Onboarded and mentored new hires',
      ],
    },
    {
      company:  'Gao Tek',
      location: 'Remote',
      role:     'Software Intern',
      period:   'Aug 2021 – Nov 2021',
      details: [
        'Java / JavaScript maintenance & bug fixes',
        'Managed AWS EC2 instances',
        'Led and coordinated a team of 6 interns',
      ],
    },
  ],

  // ── Projects ───────────────────────────────────────────────────────────────
  projects: [
    {
      name:  'Project Sidereal',
      desc:  'AI/Financial analysis engine with local LLM inference',
      stack: ['Python', 'Ollama', 'Hugging Face', 'DynamoDB'],
    },
    {
      name:  'FraudShield-Lite',
      desc:  'Real-time fraud detection pipeline',
      stack: ['PostgreSQL', 'Node.js', 'Express'],
    },
    {
      name:  'AI Automation Suite',
      desc:  'Node.js-driven financial sanity check workflows',
      stack: ['Node.js', 'AWS Bedrock', 'LLMOps'],
    },
  ],

  // ── Skills ─────────────────────────────────────────────────────────────────
  skills: {
    'Languages & Frameworks': ['Node.js', 'Express', 'React', 'GoLang', 'Python', 'Java', 'JavaScript', 'SQL', 'Terraform'],
    'AI / ML':                ['AWS Bedrock', 'Polly', 'Ollama', 'Hugging Face', 'LLMOps'],
    'Cloud':                  ['RDS', 'Aurora', 'DynamoDB', 'SQS', 'S3', 'EC2', 'CloudTrail', 'Kubernetes', 'Docker'],
    'Security':               ['Okta', 'IDP', 'SOC2', 'ISO 27001'],
  },

  // ── Education ──────────────────────────────────────────────────────────────
  education: {
    degree:      'B.Tech, Computer Engineering',
    institution: 'Parul University',
    location:    'Vadodara, India',
    year:        '2022',
  },
};

export default PROFILE;
