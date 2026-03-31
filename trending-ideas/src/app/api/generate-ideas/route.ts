import { NextResponse } from 'next/server';
import { saveIdeas, clearIdeas } from '@/lib/db';

interface SemanticMapping {
  keywords: string[];
  solutionFormat: string;
  techStack: string[];
}

const semanticEngine: SemanticMapping[] = [
  {
    keywords: ['mobile', 'phone', 'app', 'android', 'ios'],
    solutionFormat: "A cross-platform mobile application specifically designed to tackle '$1' by offering native on-the-go tools.",
    techStack: ['React Native', 'Expo', 'Supabase', 'Tailwind']
  },
  {
    keywords: ['data', 'analytics', 'dashboard', 'track', 'monitor', 'metrics'],
    solutionFormat: "A centralized real-time dashboard unifying data streams to resolve the pain of '$1'.",
    techStack: ['Next.js', 'PostgreSQL', 'Prisma', 'Recharts']
  },
  {
    keywords: ['automate', 'slow', 'time', 'manual', 'repetitive', 'api'],
    solutionFormat: "An automation pipeline and integration workflow eliminating the manual steps behind '$1'.",
    techStack: ['Node.js', 'BullMQ', 'Redis', 'AWS Lambda']
  },
  {
    keywords: ['team', 'people', 'collaborate', 'share', 'client'],
    solutionFormat: "A collaborative B2B workspace focused purely on streamlining '$1' across different user roles.",
    techStack: ['React', 'WebSockets', 'Clerk Auth', 'MongoDB']
  },
  {
    keywords: ['money', 'finance', 'pay', 'cost', 'expensive', 'budget'],
    solutionFormat: "A financial tracking utility bringing transparent pricing and saving tools directly to the core problem: '$1'.",
    techStack: ['SvelteKit', 'PlanetScale', 'Stripe API', 'Tailwind']
  },
  {
    keywords: ['ai', 'generate', 'write', 'read', 'think', 'smart', 'gpt'],
    solutionFormat: "An AI wrapper application utilizing custom fine-tuning and retrieval to autonomously solve '$1'.",
    techStack: ['Next.js App Router', 'OpenAI API', 'Pinecone Vector DB']
  },
  {
    keywords: ['learn', 'study', 'course', 'teach', 'student', 'education'],
    solutionFormat: "An adaptive learning platform that uses spaced repetition and AI tutoring to address '$1'.",
    techStack: ['Next.js', 'OpenAI API', 'PostgreSQL', 'Vercel']
  },
  {
    keywords: ['health', 'fitness', 'workout', 'diet', 'sleep', 'mental'],
    solutionFormat: "A health-tech platform combining wearable data integration with AI coaching to resolve '$1'.",
    techStack: ['React Native', 'HealthKit', 'Firebase', 'TensorFlow Lite']
  }
];

const fallbackSolution = "A modern SaaS product wrapping advanced capabilities into a simple interface specifically to fix: '$1'.";
const fallbackTechStack = ['Next.js', 'Tailwind CSS', 'Vercel Edge', 'Supabase'];

function generateRoadmap(difficulty: 'easy' | 'medium' | 'hard', techStack: string[]): any {
  const steps: any[] = [];
  const stackStr = techStack.join(', ');

  // Phase 1: Planning
  steps.push({
    id: 'p1',
    title: 'Project Setup & Architecture',
    description: `Initialize a modern codebase using ${stackStr}. Configure essential project structure, ESLint, and environment variables.`,
    duration: 'Day 1-2',
    phase: 'planning',
    milestones: ['Git repository initialization', 'Tech stack configuration', 'Basic folder structure design'],
    techStack: ['GitHub', 'Figma', 'ESLint', techStack[0] || 'Node']
  });

  // Phase 2: Core Development
  if (difficulty === 'easy') {
    steps.push({
      id: 'd1',
      title: 'Core Feature Implementation',
      description: 'Build the primary value proposition and essential user workflows.',
      duration: 'Day 3-5',
      phase: 'development',
      milestones: ['Database schema design', 'MVP frontend components', 'Core logic implementation'],
      techStack: techStack
    });
  } else if (difficulty === 'medium') {
    steps.push({
      id: 'd1',
      title: 'Database & API Design',
      description: 'Implement a robust backend with secure endpoints and data validation.',
      duration: 'Week 1',
      phase: 'development',
      milestones: ['Schema definition', 'API endpoint logic', 'Authentication & Authorization'],
      techStack: [techStack[0] || 'Node', 'PostgreSQL', 'Prisma', 'Auth']
    });
    steps.push({
      id: 'd2',
      title: 'UI/UX & Frontend Integration',
      description: 'Create a high-fidelity interface with smooth interactive elements and animations.',
      duration: 'Week 2',
      phase: 'development',
      milestones: ['State management setup', 'Responsive dashboard', 'Real-time data fetching'],
      techStack: [techStack[1] || 'React', 'Zustand', 'Tailwind CSS', 'Framer Motion']
    });
  } else {
    steps.push({
      id: 'd1',
      title: 'Complex Backend Architecture',
      description: 'Handle high-volume processing and advanced integrations.',
      duration: 'Week 1-2',
      phase: 'development',
      milestones: ['Microservices/Edge logic', 'Advanced caching', 'Third-party API integrations'],
      techStack: [techStack[0] || 'Node', 'Redis', 'Docker', 'GraphQL']
    });
    steps.push({
      id: 'd2',
      title: 'Advanced AI/Data Pipeline',
      description: 'Custom AI fine-tuning or complex data processing workflows.',
      duration: 'Week 3',
      phase: 'development',
      milestones: ['Model implementation', 'Data sanitization', 'Advanced vector search'],
      techStack: ['Python', 'TensorFlow', 'Pinecone', techStack[1] || 'Next.js']
    });
    steps.push({
      id: 'd3',
      title: 'Enterprise-grade Security & UI',
      description: 'Full polish with extreme attention to detail and performance.',
      duration: 'Week 4',
      phase: 'development',
      milestones: ['End-to-end encryption', 'Performance profiling', 'Multi-tenant support'],
      techStack: ['Cloudflare', 'AWS KMS', 'Stripe', 'Datadog']
    });
  }

  // Phase 3: Launch
  steps.push({
    id: 'l1',
    title: 'Testing & Production Deployment',
    description: 'Final quality assurance and public launch sequence.',
    duration: difficulty === 'easy' ? 'Day 6-7' : 'Final Week',
    phase: 'launch',
    milestones: ['Cross-device testing', 'Analytics integration', 'Vercel/Production deployment'],
    techStack: ['Vercel', 'GitHub Actions', 'PostHog', 'Sentry']
  });

  return {
    steps,
    estimatedTotalTime: difficulty === 'easy' ? '1 week' : difficulty === 'medium' ? '1 month' : '2+ months',
    difficulty
  };
}

function generateTitle(topic: string, problemStr: string): string {
  const prefixes = ['Smart', 'Neo', 'Omni', 'True', 'Fast', 'Hyper', 'Core', 'Meta', 'Zen', 'Arc'];
  const suffixes = ['Flow', 'Sync', 'Base', 'Hub', 'Tracker', 'Pilot', 'Engine', 'Scale', 'Lens', 'Forge'];

  const p = prefixes[Math.floor(Math.random() * prefixes.length)];
  const s = suffixes[Math.floor(Math.random() * suffixes.length)];

  const cleanTopic = topic.split(' ')[0].replace(/[^a-zA-Z]/g, '');
  const titleTopic = cleanTopic ? cleanTopic.charAt(0).toUpperCase() + cleanTopic.slice(1).toLowerCase() : 'Venture';

  if (Math.random() > 0.5) return `${p}${titleTopic}`;
  return `${titleTopic}${s}`;
}

function processIdeaAlgorithmically(enrichedProblem: any, baseTopic: string) {
  const problem = enrichedProblem.problem.trim();
  const lowerProblem = problem.toLowerCase();

  let chosenSolution = fallbackSolution;
  let chosenStack = fallbackTechStack;

  for (const mapping of semanticEngine) {
    if (mapping.keywords.some(kw => lowerProblem.includes(kw))) {
      chosenSolution = mapping.solutionFormat;
      chosenStack = mapping.techStack;
      break;
    }
  }

  const truncProb = problem.substring(0, 60) + (problem.length > 60 ? '...' : '');
  const finalSolution = chosenSolution.replace('$1', truncProb);

  return {
    title: generateTitle(baseTopic, problem),
    problem: problem,
    solution: finalSolution,
    techStack: chosenStack,
    trendScore: enrichedProblem.trendScore,
    category: enrichedProblem.category,
    difficulty: enrichedProblem.difficulty,
    buildTime: enrichedProblem.buildTime,
    validation: enrichedProblem.validation,
    sourceSubreddits: enrichedProblem.sourceSubreddits,
    tags: enrichedProblem.tags,
    roadmap: generateRoadmap(enrichedProblem.difficulty, chosenStack),
  };
}

export async function POST(req: Request) {
  try {
    const { analysis, topic } = await req.json();

    const baseTopic = topic || 'Tech';
    const enrichedProblems = analysis.enrichedProblems && analysis.enrichedProblems.length > 0
      ? analysis.enrichedProblems
      : [{
          problem: 'Lack of unified dashboards causes context switching and loss of tracking metrics',
          trendScore: { score: 65, growth: 'rising', mentions: 3, recency: 2, engagement: 45 },
          validation: { quotes: ['Multiple complaints about fragmented tools'], mentionCount: 3, targetAudience: 'Tech professionals', whyValid: 'Consistent pattern across communities' },
          category: 'Productivity',
          difficulty: 'medium',
          buildTime: '1 month',
          sourceSubreddits: ['productivity'],
          tags: ['Productivity', 'medium', 'rising'],
        }];

    // Clear old ideas for fresh generation
    await clearIdeas();

    const selectedProblems = enrichedProblems.slice(0, 10);

    const generatedIdeas = selectedProblems.map((ep: any) => {
      return processIdeaAlgorithmically(ep, baseTopic);
    });

    const savedIdeas = await saveIdeas(generatedIdeas);

    await new Promise(resolve => setTimeout(resolve, 500));

    return NextResponse.json({ success: true, ideas: savedIdeas });
  } catch (error) {
    console.error("Generator Error:", error);
    return NextResponse.json({ success: false, error: 'Failed to algorithmically synthesize ideas' }, { status: 500 });
  }
}
