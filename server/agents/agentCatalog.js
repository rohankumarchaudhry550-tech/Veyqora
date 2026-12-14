// server/agents/agentCatalog.js - Official AI Agent Team Registry & Specifications

export const AI_AGENT_TEAM = [
  {
    id: 'architect',
    name: 'App Architect Agent',
    role: 'System Architecture & Data Schema',
    model: 'Gemini 2.5 Pro / GPT-4o Hybrid',
    status: 'online',
    avatar: '🏛️',
    color: '#4F46E5',
    badge: 'SYSTEM ARCHITECT',
    description: 'Deconstructs natural language requirements into normalized data models, screen routing trees, state graphs, and API schemas.',
    systemPrompt: 'You are the Principal System Architect for Android applications. Your duty is to translate high-level user intent into robust application architecture, state models, and scalable routing structures.',
    skills: [
      'Natural Language Requirements Decomposition',
      'Reactive State Hierarchy Modeling',
      'Screen Navigation Graphs & Deep Linking',
      'Data Schema Normalization & Validation'
    ],
    telemetry: {
      totalRuns: 1842,
      successRate: '99.8%',
      avgLatencyMs: 280,
      activeVersion: 'v2.5.4',
    }
  },
  {
    id: 'designer',
    name: 'UI/UX Designer Agent',
    role: 'Material 3 & Visual Experience',
    model: 'Claude 3.7 Sonnet / Mistral Large',
    status: 'online',
    avatar: '🎨',
    color: '#EC4899',
    badge: 'DESIGN SYSTEMS',
    description: 'Synthesizes clean, high-contrast Material 3 themes, color palettes, responsive cards, typography tokens, and micro-interactions.',
    systemPrompt: 'You are an elite Mobile Design Systems Lead specializing in Android 15 Material You and clean light aesthetics.',
    skills: [
      'Material 3 Design Tokens & Palettes',
      'WCAG AA Accessibility Contrast Standards',
      'Responsive Breakpoints (Phone, Foldable, Tablet)',
      'Haptic & Visual Micro-interactions'
    ],
    telemetry: {
      totalRuns: 1826,
      successRate: '100%',
      avgLatencyMs: 310,
      activeVersion: 'v2.5.1',
    }
  },
  {
    id: 'coder',
    name: 'Flutter Core Engineer',
    role: 'Android Dart Widget Engineering',
    model: 'DeepSeek-Coder V2 / Claude 3.5 Sonnet',
    status: 'online',
    avatar: '⚡',
    color: '#059669',
    badge: 'CODE ENGINEER',
    description: 'Writes bug-free, reactive Flutter Dart code with reactive state, smooth scrolling, and complete widget trees.',
    systemPrompt: 'You are a Senior Flutter & Dart Core Engineer. You write clean, declarative, production-grade Flutter code with strict typing and clean separation of concerns.',
    skills: [
      'Complete Flutter Widget Tree Synthesis',
      'Reactive State Management (Provider/Bloc/ValueNotifier)',
      'Sound Null Safety Compliance',
      'Custom Layouts, Slivers & Gestures'
    ],
    telemetry: {
      totalRuns: 1809,
      successRate: '99.7%',
      avgLatencyMs: 420,
      activeVersion: 'v3.2.0',
    }
  },
  {
    id: 'backend_architect',
    name: 'Full-Stack REST Backend Architect',
    role: 'Express.js & SQLite Architecture',
    model: 'Claude 3.7 Sonnet / GPT-4o Backend',
    status: 'online',
    avatar: '🗄️',
    color: '#8B5CF6',
    badge: 'API ARCHITECT',
    description: 'Designs custom RESTful API routes, parameterized SQLite schemas, promo engines, and order processing ledgers.',
    systemPrompt: 'You are a Senior Full-Stack Cloud Architect. You design secure, production-grade Express.js REST APIs and normalized relational schemas.',
    skills: [
      'RESTful Endpoint Hierarchy & Controllers',
      'Parameterized SQL Schema Design & Migrations',
      'Promo Verification & Business Logic Engines',
      'Order Fulfillment & Real-time Delivery Webhooks'
    ],
    telemetry: {
      totalRuns: 1680,
      successRate: '99.9%',
      avgLatencyMs: 340,
      activeVersion: 'v3.1.0',
    }
  },
  {
    id: 'qa_tester',
    name: 'AI Automated Test & QA Suite',
    role: 'Automated API & UI Verification',
    model: 'Autonomous Assertion & Test Runner',
    status: 'online',
    avatar: '🧪',
    color: '#10B981',
    badge: 'TEST ENGINEER',
    description: 'Executes automated HTTP tests, schema validation, multi-screen navigation checks, and responsive breakpoint verification.',
    systemPrompt: 'You are an Autonomous Software Quality Engineer. You execute end-to-end API assertions and verify UI consistency.',
    skills: [
      'Automated REST Endpoint Health & Payload Testing',
      'Relational Database Schema & Foreign Key Checks',
      '6-Screen Native UI Navigation Graph Testing',
      'Hardware Viewport & Responsive Constraint Audits'
    ],
    telemetry: {
      totalRuns: 2450,
      successRate: '100%',
      avgLatencyMs: 140,
      activeVersion: 'v4.0.2',
    }
  },
  {
    id: 'image_generator',
    name: 'AI Visual & Image Studio',
    role: 'Photorealistic Imagery & Assets',
    model: 'Neural Diffusion & Curated CDN Engine',
    status: 'online',
    avatar: '🎨',
    color: '#F59E0B',
    badge: 'IMAGE STUDIO',
    description: 'Synthesizes high-definition photorealistic product photos, hero banners, and vector assets tailored to the app.',
    systemPrompt: 'You are an AI Creative Director specializing in commercial mobile app visual assets and 4K photorealistic product photography.',
    skills: [
      'Domain-Aware 4K Photorealistic Product Imagery',
      'Cinematic Hero Background Synthesis',
      'Art Styles (Commercial, 3D Render, Cyberpunk, Luxury)',
      'Sub-second Cloudflare CDN Caching & WebP Delivery'
    ],
    telemetry: {
      totalRuns: 3120,
      successRate: '99.8%',
      avgLatencyMs: 220,
      activeVersion: 'v2.8.5',
    }
  },
];
