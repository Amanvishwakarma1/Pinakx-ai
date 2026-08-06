import type { FlagshipModel, Project, Service, Testimonial, FaqItem, TimelineEvent } from '../types';

export const SITE_CONFIG = {
  name: 'PINAKX AI',
  tagline: 'Autonomous Cognitive Engineering & Spatial Intelligence',
  description: 'Engineering high-velocity synthetic intelligence, autonomous multi-agent swarms, and hyper-dimensional neural architectures for enterprise frontiers.',
  year: '2026',
  awards: ['Awwwards Site of the Month', 'FWA of the Day', 'CSSDA Special Kudos', 'Red Dot Design Award'],
};

export const NAV_LINKS = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'about', label: 'Vision', href: '#about' },
  { id: 'services', label: 'Capabilities', href: '#services' },
  { id: 'models', label: 'Models', href: '#models' },
  { id: 'portfolio', label: 'Works', href: '#portfolio' },
  { id: 'testimonials', label: 'Impact', href: '#testimonials' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
  { id: 'contact', label: 'Initiate', href: '#contact' },
];

export const FLAGSHIP_MODELS: FlagshipModel[] = [
  {
    id: 'pinakx-omni',
    name: 'PINAKX-OMNI v4',
    tagline: '1.2 Trillion Parameter Spatial-Multimodal Engine',
    description: 'Real-time 4D scene decomposition, voice-to-spatial reasoning, and sub-10ms latency autonomous action execution.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
    stats: [
      { label: 'Latency', value: '4.2ms' },
      { label: 'Context Window', value: '10M Tokens' },
      { label: 'Benchmark', value: '99.4%' },
    ],
    tags: ['Multimodal 4D', 'Sub-10ms Engine', 'Real-Time Synthesis'],
    color: '#ff3b30',
  },
  {
    id: 'quantum-neuro',
    name: 'QUANTUM-NEURO X',
    tagline: 'Autonomous Multi-Agent Swarm Orchestrator',
    description: 'Self-assembling neural mesh capable of solving complex high-dimensional mathematical, chemical, and cryptographic proofs.',
    image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=1200&auto=format&fit=crop',
    stats: [
      { label: 'Agents Swarm', value: '10,000+' },
      { label: 'Accuracy', value: '99.8%' },
      { label: 'Compute Saved', value: '78%' },
    ],
    tags: ['Swarm Robotics', 'Self-Assembly', 'Zero-Shot Logic'],
    color: '#00f0ff',
  },
  {
    id: 'vortex-vision',
    name: 'VORTEX-VISION 3D',
    tagline: 'Photorealistic Neural Radiance & Gaussian Splatting',
    description: 'Generates instant interactive 3D spatial environments from single monocular video streams with micro-second physics simulation.',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=1200&auto=format&fit=crop',
    stats: [
      { label: 'Resolution', value: '8K Spatial' },
      { label: 'Render FPS', value: '120 FPS' },
      { label: 'Compression', value: '400x' },
    ],
    tags: ['Gaussian Splatting', 'NeRF Synthesis', 'Micro Physics'],
    color: '#a855f7',
  },
  {
    id: 'aether-agent',
    name: 'AETHER-AGENT PRIME',
    tagline: 'Continuous Machine Consciousness & Executive Reasoning',
    description: 'Long-term episodic memory architecture enabling hyper-personalized executive workflow automation across global enterprise stacks.',
    image: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1200&auto=format&fit=crop',
    stats: [
      { label: 'Uptime', value: '99.999%' },
      { label: 'Tasks Executed', value: '1.4B/day' },
      { label: 'Memory Retention', value: 'Infinite' },
    ],
    tags: ['Episodic Memory', 'Autonomous Execution', 'Zero Drift'],
    color: '#22c55e',
  },
];

export const SERVICES: Service[] = [
  {
    id: 'autonomous-agents',
    title: 'Autonomous Swarm Engineering',
    subtitle: 'Self-governing cognitive agent networks',
    description: 'We construct multi-agent AI ecosystems that continuously collaborate, evaluate, and execute complex workflows without human intervention.',
    iconName: 'Cpu',
    features: [
      'Self-healing neural loops & fault tolerance',
      'Dynamic dynamic tool synthesis on-the-fly',
      'Multi-modal sensory inputs (Vision, Audio, Code)',
      'Sub-millisecond inter-agent consensus protocol'
    ],
    specs: [
      { label: 'Concurrency', value: 'Unlimited' },
      { label: 'Decoupling', value: 'Event-Driven' }
    ]
  },
  {
    id: 'spatial-ai',
    title: 'Spatial & 4D Computer Vision',
    subtitle: 'Real-time spatial perception and radiance fields',
    description: 'Transforming raw pixels into high-fidelity 3D radiance fields, scene graphs, and robotic navigation meshes in micro-seconds.',
    iconName: 'Eye',
    features: [
      'Real-time Gaussian Splatting rendering',
      'Monocular depth & occupancy estimation',
      'Synthetic dataset generation pipeline',
      'Zero-latency edge hardware acceleration'
    ],
    specs: [
      { label: 'Framework', value: 'CUDA / WebGPU' },
      { label: 'Precision', value: 'Sub-millimeter' }
    ]
  },
  {
    id: 'custom-llm',
    title: 'Proprietary Foundation Fine-Tuning',
    subtitle: 'Domain-specific neural parameter specialization',
    description: 'Custom training and RLHF alignment of open and private foundation models trained strictly on enterprise proprietary datasets.',
    iconName: 'Zap',
    features: [
      'Mechanistic interpretability auditing',
      'DPO / RLHF alignment optimization',
      'Quantization to 2-bit FP8 micro-weights',
      'Zero data leakage privacy guarantees'
    ],
    specs: [
      { label: 'Model Size', value: '1B to 1T Params' },
      { label: 'Security', value: 'Air-Gapped Ready' }
    ]
  },
  {
    id: 'neuro-interface',
    title: 'Spatial UI & Generative Interfaces',
    subtitle: 'Liquid, adaptive user experiences driven by intent',
    description: 'Building next-generation WebGL and spatial interfaces that dynamically reshape themselves based on user intent and cognitive load.',
    iconName: 'Sparkles',
    features: [
      'Intent-driven generative UI synthesis',
      'GSAP & WebGL hardware-accelerated motion',
      'Biometric & eye-tracking gesture mapping',
      'Ultra-fluid physical scroll physics'
    ],
    specs: [
      { label: 'Frame Rate', value: 'Constant 60-120 FPS' },
      { label: 'Aesthetics', value: 'Awwwards Award Standard' }
    ]
  }
];

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: 'project-hyperion',
    title: 'Hyperion Neural OS',
    subtitle: 'Spatial Operating System for Autonomous Labs',
    category: 'Autonomous Agents',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop',
    description: 'A revolutionary WebGL-powered spatial desktop operating system allowing biophysicists to manipulate molecular structures using eye-gaze and conversational AI.',
    tags: ['Spatial WebGL', 'R3F', 'Agent Swarm', 'Bio-Intelligence'],
    metric: '+340% Research Output',
    link: '#',
    year: '2026',
    featured: true,
  },
  {
    id: 'project-synthia',
    title: 'Synthia Generative Soundscape',
    subtitle: 'AI-Driven Atmospheric Spatial Audio Engine',
    category: 'Generative AI',
    image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=1200&auto=format&fit=crop',
    description: 'Generates infinite, uncompressed 3D binaural audio landscapes reacting live to listener heart-rate and ambient environment lighting.',
    tags: ['Generative Audio', 'WebAudio API', 'Neural DSP'],
    metric: '1.2M Daily Listeners',
    link: '#',
    year: '2025',
    featured: true,
  },
  {
    id: 'project-vortex',
    title: 'Vortex Autonomous Logistics',
    subtitle: 'Global Drone Swarm Fleet Routing Engine',
    category: 'Computer Vision',
    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=1200&auto=format&fit=crop',
    description: 'Centralized neural dispatch orchestrating over 40,000 autonomous delivery drones simultaneously with zero collision record.',
    tags: ['Edge AI', 'Reinforcement Learning', 'Sub-ms Routing'],
    metric: '0.000% Failure Rate',
    link: '#',
    year: '2026',
    featured: true,
  },
  {
    id: 'project-aether',
    title: 'Aether Financial Oracle',
    subtitle: 'Quantum-Assisted High Frequency Prediction Engine',
    category: 'Neural Compute',
    image: 'https://images.unsplash.com/photo-1642543492481-44e81e3914a7?q=80&w=1200&auto=format&fit=crop',
    description: 'Sub-microsecond sentiment analysis and macro market liquidity prediction utilizing hybrid quantum-classical neural networks.',
    tags: ['Quantum Neural Net', 'FPGA Acceleration', 'High-Freq AI'],
    metric: '94.2% Alpha Win Rate',
    link: '#',
    year: '2025',
    featured: false,
  },
  {
    id: 'project-chronos',
    title: 'Chronos Synthetic Human',
    subtitle: 'Photorealistic Real-Time Interactive Avatar',
    category: 'Generative AI',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop',
    description: 'Uncanny real-time facial mesh synthesis streaming 4K video avatars at 60 FPS with micro-expression emotion alignment.',
    tags: ['Face Mesh AI', 'Unreal Engine 5', 'Live Streaming'],
    metric: '12ms E2E Latency',
    link: '#',
    year: '2026',
    featured: false,
  },
  {
    id: 'project-nexus',
    title: 'Nexus Surgical Robotics',
    subtitle: 'Sub-Millimeter Robotic Surgery Assistance',
    category: 'Computer Vision',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1200&auto=format&fit=crop',
    description: 'Augmented reality vision overlay assisting surgeons with real-time tumor boundary detection during critical brain procedures.',
    tags: ['Medical AI', 'Sub-mm Precision', 'AR Spatial Overlay'],
    metric: '100% Surgical Safety',
    link: '#',
    year: '2026',
    featured: true,
  },
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: '2023',
    title: 'Inception & Quantum Foundation',
    description: 'Founded by senior AI researchers from DeepMind, Stanford, and MIT with a singular mission: bridge synthetic consciousness and physical space.',
    badge: 'Genesis Phase',
    stats: '$12M Seed Round',
  },
  {
    year: '2024',
    title: 'Launch of Pinakx-Omni 1.0',
    description: 'Released our first multimodal spatial AI architecture, outperforming global benchmarks in real-time visual-language reasoning.',
    badge: 'Breakthrough',
    stats: '100M+ API Requests',
  },
  {
    year: '2025',
    title: 'Autonomous Swarm Protocol',
    description: 'Pioneered decentralized multi-agent synchronization algorithms deployed across Fortune 500 defense and biomedical enterprises.',
    badge: 'Scale Phase',
    stats: '500+ Enterprise Clients',
  },
  {
    year: '2026',
    title: 'The Next Epoch: Pinakx 4.0',
    description: 'Unveiling self-assembling neural compute fabrics, spatial 4D Gaussian synthesis, and zero-latency human-AI cognitive integration.',
    badge: 'Current Frontier',
    stats: '99.999% Reliability',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote: "Pinakx AI's autonomous agent swarm reduced our genomic drug-target discovery timeline from 18 months down to 4 days. It is purely magic.",
    name: "Dr. Elena Rostova",
    role: "Chief Technology Officer",
    company: "Biovance Pharmaceuticals",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop",
    rating: 5,
  },
  {
    id: '2',
    quote: "The visual craft, spatial WebGL mastery, and sheer processing power of Pinakx AI set a brand new benchmark for high-performance creative engineering.",
    name: "Marcus Vance",
    role: "Global Creative Director",
    company: "Aetheria Interactive",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
    rating: 5,
  },
  {
    id: '3',
    quote: "We integrated Vortex-Vision into our satellite imaging cluster. The real-time 3D depth reconstruction at sub-5ms speed is mind-blowing.",
    name: "Sarah Chen",
    role: "VP of Autonomous Perception",
    company: "Orbital Space Dynamics",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop",
    rating: 5,
  },
  {
    id: '4',
    quote: "Working with the Pinakx engineering team felt like collaborating with visitors from 10 years in the future. Utterly flawless quality.",
    name: "Julian Thorne",
    role: "Managing Partner",
    company: "Obsidian Ventures",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    rating: 5,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How does Pinakx AI differ from traditional foundation model providers?',
    answer: 'Pinakx AI specializes in autonomous multi-agent swarm coordination and spatial WebGL/4D environment perception. Rather than standard text completion, our architectures execute end-to-end multi-step actions with physical motion physics, microsecond latencies, and air-gapped security.',
    category: 'Architecture',
  },
  {
    id: 'faq-2',
    question: 'Can Pinakx AI models be deployed completely on-premise or in private clouds?',
    answer: 'Yes. All Pinakx-Omni and Quantum-Neuro models support full air-gapped containerized deployment with hardware acceleration across NVIDIA H100/B200, WebGPU, and custom ASIC TPU arrays.',
    category: 'Deployment',
  },
  {
    id: 'faq-3',
    question: 'What performance framerates and response latencies can we expect?',
    answer: 'Our WebGL spatial interfaces are locked at a buttery smooth 60 to 120 FPS. Model inference latencies range from sub-4ms for real-time vision processing up to 15ms for multi-agent reasoning consensus.',
    category: 'Performance',
  },
  {
    id: 'faq-4',
    question: 'How do you handle enterprise data privacy and model governance?',
    answer: 'We strictly enforce Zero-Data Retention protocols. Your private enterprise data is processed entirely in isolated memory enclaves and never utilized for public baseline fine-tuning.',
    category: 'Security',
  },
  {
    id: 'faq-5',
    question: 'What is the onboarding process for an enterprise custom AI project?',
    answer: 'Our senior AI architects initiate a 2-week Discovery & Neural Architecture Mapping sprint. We then deploy prototype agent swarms into your sandbox environment within 14 days.',
    category: 'Process',
  },
];
