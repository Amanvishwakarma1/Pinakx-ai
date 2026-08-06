import type { FlagshipModel, Project, Service, Testimonial, FaqItem, TimelineEvent, ProcessStep, AiNetworkNode } from '../types';

export const SITE_CONFIG = {
  name: 'PinakXAI',
  tagline: 'BUILDING THE FUTURE WITH PRECISION',
  description: 'We engineer world-class AI products, enterprise platforms, cloud infrastructure, and spatial cognitive systems with uncompromising precision.',
  year: '2026',
  awards: ['Awwwards Site of the Day', 'FWA of the Month', 'CSSDA Special Kudos', 'Red Dot Best of the Best'],
};

export const NAV_LINKS = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'about', label: 'Philosophy', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'ai-network', label: 'AI Swarm', href: '#ai-network' },
  { id: 'process', label: 'Process', href: '#process' },
  { id: 'models', label: 'Products', href: '#models' },
  { id: 'portfolio', label: 'Works', href: '#portfolio' },
  { id: 'contact', label: 'Initiate', href: '#contact' },
];

export const SERVICES: Service[] = [
  {
    id: 'web-engineering',
    title: 'Web Platforms & Engineering',
    subtitle: 'Blue Energy Signature',
    description: 'High-velocity, WebGL-accelerated web architectures built for sub-second page loads, fluid physics, and global scale.',
    iconName: 'Globe',
    energyType: 'blue',
    energyColor: '#3B82F6',
    features: [
      'Next-Gen React 19 & Server Components',
      'Hardware-accelerated WebGL canvas scenes',
      'Micro-frontend architecture & edge caching',
      'Awwwards-standard motion & micro-interactions'
    ],
    specs: [
      { label: 'Performance', value: '100 / 100 Lighthouse' },
      { label: 'Framerate', value: 'Constant 60-120 FPS' }
    ]
  },
  {
    id: 'mobile-apps',
    title: 'Native & Cross-Platform Mobile',
    subtitle: 'Purple Pulse Signature',
    description: 'Ultra-polished iOS and Android mobile experiences engineered with smooth 120Hz gesture physics and biometrics.',
    iconName: 'Smartphone',
    energyType: 'purple',
    energyColor: '#7B3CFF',
    features: [
      'Swift & Kotlin native module bridges',
      'Sub-millisecond offline storage sync',
      'Haptic feedback & fluid gesture animations',
      'Air-gapped biometric security protocols'
    ],
    specs: [
      { label: 'Framerate', value: '120Hz Fluid' },
      { label: 'Uptime', value: '99.999% SLA' }
    ]
  },
  {
    id: 'ai-solutions',
    title: 'Autonomous AI & Agent Systems',
    subtitle: 'Electric Cyan Signature',
    description: 'Self-governing cognitive multi-agent swarms, custom LLM parameter fine-tuning, and sub-10ms neural inference engines.',
    iconName: 'Cpu',
    energyType: 'cyan',
    energyColor: '#00E5FF',
    features: [
      'Multi-agent swarm peer consensus loops',
      'Private foundation model fine-tuning (DPO/RLHF)',
      'Spatial 4D radiance & vision perception',
      'Zero-data retention enterprise enclaves'
    ],
    specs: [
      { label: 'Latency', value: '< 4.2ms Inference' },
      { label: 'Accuracy', value: '99.8% Zero Drift' }
    ]
  },
  {
    id: 'cloud-services',
    title: 'Cloud Infrastructure & DevOps',
    subtitle: 'Indigo Glow Signature',
    description: 'Hyper-scalable, zero-trust cloud orchestration, auto-scaling Kubernetes clusters, and multi-region failover networks.',
    iconName: 'Server',
    energyType: 'indigo',
    energyColor: '#5B5FFF',
    features: [
      'Terraform & Infrastructure-as-Code automation',
      'Edge compute & WebGPU cluster dispatch',
      'Continuous CI/CD deployment pipelines',
      'SOC2 & ISO-27001 compliance standards'
    ],
    specs: [
      { label: 'Throughput', value: '1M Req / sec' },
      { label: 'Security', value: 'Zero-Trust Mesh' }
    ]
  },
  {
    id: 'enterprise-software',
    title: 'Business Solutions (ERP, CRM, HRMS)',
    subtitle: 'Gold Pulse Signature',
    description: 'Mission-critical enterprise operating software tailored specifically for high-growth global technology companies.',
    iconName: 'Layers',
    energyType: 'gold',
    energyColor: '#D4AF37',
    features: [
      'Automated payroll, HRMS, and talent intelligence',
      'Real-time financial analytics & CRM pipelines',
      'Custom ERP workflow automation modules',
      'Seamless REST / GraphQL API mesh integrations'
    ],
    specs: [
      { label: 'Efficiency', value: '+350% Speedup' },
      { label: 'Integration', value: 'Zero-Downtime' }
    ]
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'DISCOVERY',
    subtitle: 'Neural Alignment & Scope',
    description: 'Deconstructing core objectives, technical constraints, and competitive positioning with extreme precision.',
    icon: 'Search',
    color: '#3B82F6',
    deliverables: ['System Blueprint', 'Tech Stack Selection', 'Sprint Trajectory'],
  },
  {
    step: '02',
    title: 'PLANNING',
    subtitle: 'Architectural Blueprinting',
    description: 'Designing data schemas, API contracts, security protocols, and micro-service boundaries.',
    icon: 'FileText',
    color: '#5B5FFF',
    deliverables: ['API Schema Specs', 'Database ERD', 'Infrastructure Topology'],
  },
  {
    step: '03',
    title: 'DESIGN',
    subtitle: 'Spatial UI/UX & Motion System',
    description: 'Handcrafting high-fidelity visual interfaces, motion design tokens, and luxury interactive components.',
    icon: 'Layout',
    color: '#7B3CFF',
    deliverables: ['Figma Design System', 'Motion Prototypes', 'Design Tokens'],
  },
  {
    step: '04',
    title: 'DEVELOPMENT',
    subtitle: 'High-Velocity Engineering',
    description: 'Building clean, modular, fully-typed codebases powered by React 19, TypeScript, and WebGL physics.',
    icon: 'Code',
    color: '#00E5FF',
    deliverables: ['Modular React Components', 'GSAP Timelines', '3D WebGL Canvas'],
  },
  {
    step: '05',
    title: 'TESTING',
    subtitle: 'Stress & Vulnerability Audits',
    description: 'Executing automated unit tests, end-to-end user flows, framerate audits, and zero-trust security penetration.',
    icon: 'ShieldCheck',
    color: '#22C55E',
    deliverables: ['60 FPS Framerate Audit', 'Security Penetration', 'E2E Suite'],
  },
  {
    step: '06',
    title: 'DEPLOYMENT',
    subtitle: 'Global Edge Rollout',
    description: 'Orchestrating zero-downtime blue/green deployment across multi-region edge cloud networks.',
    icon: 'Rocket',
    color: '#D4AF37',
    deliverables: ['Edge Deployment', 'CDN Configuration', 'Live Telemetry'],
  },
  {
    step: '07',
    title: 'SUPPORT',
    subtitle: 'Continuous Telemetry & SLA',
    description: 'Providing 24/7 autonomous monitoring, continuous performance optimization, and proactive maintenance.',
    icon: 'Activity',
    color: '#EF4444',
    deliverables: ['24/7 SLA Guarantee', 'Automated Patching', 'Performance Tuning'],
  },
];

export const AI_NETWORK_NODES: AiNetworkNode[] = [
  {
    id: 'node-swarm',
    label: 'PinakX Swarm Orchestrator',
    category: 'Multi-Agent Mesh',
    description: 'Decentralized peer-to-peer consensus protocol allowing 10,000+ cognitive agents to solve complex tasks simultaneously.',
    connections: ['node-vision', 'node-memory', 'node-reasoning'],
    metric: '10,000+ Active Agents',
    color: '#00E5FF',
  },
  {
    id: 'node-vision',
    label: 'Vortex-Vision 4D',
    category: 'Spatial Perception',
    description: 'Real-time Gaussian splatting & monocular depth reconstruction rendering photorealistic 3D spatial scenes at 120 FPS.',
    connections: ['node-swarm', 'node-reasoning'],
    metric: 'Sub-4.2ms Latency',
    color: '#5B5FFF',
  },
  {
    id: 'node-memory',
    label: 'Aether Episodic Memory',
    category: 'Continuous Context',
    description: 'Infinite context window retention protocol storing user preferences and organizational knowledge with zero parameter drift.',
    connections: ['node-swarm', 'node-reasoning'],
    metric: '10M Token Context',
    color: '#7B3CFF',
  },
  {
    id: 'node-reasoning',
    label: 'Quantum-Logic Engine',
    category: 'Symbolic Proofs',
    description: 'Hybrid neural-symbolic solver capable of verifying complex mathematical proofs and generating production code.',
    connections: ['node-swarm', 'node-vision', 'node-memory'],
    metric: '99.8% Accuracy',
    color: '#D4AF37',
  },
];

export const FLAGSHIP_MODELS: FlagshipModel[] = [
  {
    id: 'pinakx-omni',
    name: 'PinakX-Omni v4',
    tagline: '1.2 Trillion Parameter Spatial-Multimodal Engine',
    description: 'Real-time 4D scene decomposition, voice-to-spatial reasoning, and sub-10ms latency autonomous action execution.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
    stats: [
      { label: 'Latency', value: '4.2ms' },
      { label: 'Context Window', value: '10M Tokens' },
      { label: 'Benchmark', value: '99.4%' },
    ],
    tags: ['Multimodal 4D', 'Sub-10ms Engine', 'Real-Time Synthesis'],
    color: '#5B5FFF',
  },
  {
    id: 'quantum-neuro',
    name: 'Quantum-Neuro X',
    tagline: 'Autonomous Multi-Agent Swarm Orchestrator',
    description: 'Self-assembling neural mesh capable of solving complex high-dimensional mathematical, chemical, and cryptographic proofs.',
    image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=1200&auto=format&fit=crop',
    stats: [
      { label: 'Agents Swarm', value: '10,000+' },
      { label: 'Accuracy', value: '99.8%' },
      { label: 'Compute Saved', value: '78%' },
    ],
    tags: ['Swarm Robotics', 'Self-Assembly', 'Zero-Shot Logic'],
    color: '#00E5FF',
  },
  {
    id: 'vortex-vision',
    name: 'Vortex-Vision 3D',
    tagline: 'Photorealistic Neural Radiance & Gaussian Splatting',
    description: 'Generates instant interactive 3D spatial environments from single monocular video streams with micro-second physics simulation.',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=1200&auto=format&fit=crop',
    stats: [
      { label: 'Resolution', value: '8K Spatial' },
      { label: 'Render FPS', value: '120 FPS' },
      { label: 'Compression', value: '400x' },
    ],
    tags: ['Gaussian Splatting', 'NeRF Synthesis', 'Micro Physics'],
    color: '#7B3CFF',
  },
  {
    id: 'aether-agent',
    name: 'Aether-Agent Prime',
    tagline: 'Continuous Machine Consciousness & Executive Reasoning',
    description: 'Long-term episodic memory architecture enabling hyper-personalized executive workflow automation across global enterprise stacks.',
    image: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1200&auto=format&fit=crop',
    stats: [
      { label: 'Uptime', value: '99.999%' },
      { label: 'Tasks Executed', value: '1.4B/day' },
      { label: 'Memory Retention', value: 'Infinite' },
    ],
    tags: ['Episodic Memory', 'Autonomous Execution', 'Zero Drift'],
    color: '#D4AF37',
  },
];

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: 'project-hyperion',
    title: 'Hyperion Neural OS',
    subtitle: 'Spatial Operating System for Autonomous Labs',
    category: 'AI Products',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop',
    description: 'A revolutionary WebGL-powered spatial desktop operating system allowing biophysicists to manipulate molecular structures using eye-gaze and conversational AI.',
    tags: ['Spatial WebGL', 'R3F', 'Agent Swarm', 'Bio-Intelligence'],
    metric: '+340% Research Output',
    link: '#',
    year: '2026',
    featured: true,
  },
  {
    id: 'project-erp',
    title: 'Aether Enterprise ERP',
    subtitle: 'Autonomous Global Resource Planning Engine',
    category: 'Enterprise Software',
    image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=1200&auto=format&fit=crop',
    description: 'Real-time supply chain forecasting, automated payroll, talent intelligence, and financial risk simulation for multinational conglomerates.',
    tags: ['ERP Automation', 'Financial AI', 'High Concurrency'],
    metric: '1.2B Daily Transactions',
    link: '#',
    year: '2026',
    featured: true,
  },
  {
    id: 'project-vortex',
    title: 'Vortex Fleet Manager',
    subtitle: 'Autonomous Robotics & Drone Swarm Control',
    category: 'Cloud Platforms',
    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=1200&auto=format&fit=crop',
    description: 'Centralized neural dispatch orchestrating over 40,000 autonomous delivery drones simultaneously with zero collision record.',
    tags: ['Edge AI', 'Reinforcement Learning', 'Sub-ms Routing'],
    metric: '0.000% Collision Rate',
    link: '#',
    year: '2026',
    featured: true,
  },
  {
    id: 'project-aether',
    title: 'Aether Health HRMS',
    subtitle: 'AI Talent & Workforce Intelligence Suite',
    category: 'Business Solutions',
    image: 'https://images.unsplash.com/photo-1642543492481-44e81e3914a7?q=80&w=1200&auto=format&fit=crop',
    description: 'Automated skill mapping, employee performance optimization, and intelligent talent acquisition for high-velocity software teams.',
    tags: ['HRMS Suite', 'Predictive Hiring', 'Talent Graph'],
    metric: '94.2% Retention Boost',
    link: '#',
    year: '2025',
    featured: false,
  },
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: 'PRECISION',
    title: 'Unwavering Focus & Control',
    description: 'Engineering systems with laser alignment and sub-millisecond physical control across every software boundary.',
    badge: 'Pillar 01',
    stats: 'Sub-4.2ms Execution',
  },
  {
    year: 'STRENGTH',
    title: 'Stability & Architectural Power',
    description: 'Fault-tolerant multi-region cloud infrastructures engineered to withstand extreme global peak workloads with zero downtime.',
    badge: 'Pillar 02',
    stats: '99.999% SLA Uptime',
  },
  {
    year: 'PROTECTION',
    title: 'Zero-Trust Enclaves & Privacy',
    description: 'Air-gapped data retention protocols guarding proprietary enterprise intelligence behind zero-knowledge proofs.',
    badge: 'Pillar 03',
    stats: 'SOC2 & ISO Compliant',
  },
  {
    year: 'DISCIPLINE',
    title: 'Timeless Craftsmanship',
    description: 'Every interaction, pixel, and line of code is crafted with uncompromising standards inspired by Apple and SpaceX.',
    badge: 'Pillar 04',
    stats: 'Awwwards Quality',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote: "PinakXAI doesn't just build software—they engineered our entire autonomous multi-agent platform with a degree of precision we've never seen before.",
    name: "Dr. Elena Rostova",
    role: "Chief Technology Officer",
    company: "Biovance Pharmaceuticals",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop",
    rating: 5,
  },
  {
    id: '2',
    quote: "The visual craft, WebGL mastery, and sheer engineering execution of PinakXAI stand shoulder-to-shoulder with Vercel and Apple.",
    name: "Marcus Vance",
    role: "Global Creative Director",
    company: "Aetheria Interactive",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
    rating: 5,
  },
  {
    id: '3',
    quote: "We deployed PinakXAI's enterprise cloud infrastructure across 14 regions. The zero-downtime reliability is astonishing.",
    name: "Sarah Chen",
    role: "VP of Cloud Engineering",
    company: "Orbital Space Dynamics",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop",
    rating: 5,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What core products and solutions does PinakXAI engineer?',
    answer: 'PinakXAI engineers custom AI agents, enterprise software platforms (ERP, CRM, HRMS), native mobile applications, high-performance web systems, cloud infrastructure, and automation solutions.',
    category: 'Solutions',
  },
  {
    id: 'faq-2',
    question: 'How does PinakXAI translate precision into technical execution?',
    answer: 'We enforce strict zero-trust security architecture, 60-120 FPS WebGL motion standards, sub-10ms response latencies, and modular clean code architecture.',
    category: 'Architecture',
  },
  {
    id: 'faq-3',
    question: 'Can PinakXAI platforms be deployed on private cloud or on-premise enclaves?',
    answer: 'Yes. All PinakXAI solutions support air-gapped deployment across AWS, Azure, GCP, WebGPU clusters, and private enterprise data enclaves.',
    category: 'Deployment',
  },
];
