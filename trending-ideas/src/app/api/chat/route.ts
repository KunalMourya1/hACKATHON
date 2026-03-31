import { NextResponse } from 'next/server';

// Intelligent local AI chat that responds contextually about ideas
function generateAIResponse(userMessage: string, ideaContext: any | null, conversationHistory: any[]): string {
  const lower = userMessage.toLowerCase();

  // Idea-specific context responses
  if (ideaContext) {
    if (lower.includes('mvp') || lower.includes('minimum viable')) {
      return `## MVP Roadmap for "${ideaContext.title}"

**Week 1: Foundation**
- Set up project with ${ideaContext.techStack[0]} and ${ideaContext.techStack[1] || 'TypeScript'}
- Create basic data models and API structure
- Build authentication flow

**Week 2: Core Feature**
- Implement the main solution: ${ideaContext.solution.substring(0, 100)}
- Build the primary user interface
- Add basic CRUD operations

**Week 3: Polish & Launch**
- Add error handling and edge cases
- Implement basic analytics tracking
- Deploy to production (Vercel/Railway)
- Set up monitoring

**Key Metrics to Track:**
- User signups in first week
- Daily active users
- Feature adoption rate
- NPS score after first use`;
    }

    if (lower.includes('tech stack') || lower.includes('technology')) {
      return `## Recommended Tech Stack for "${ideaContext.title}"

**Current Suggestion:** ${ideaContext.techStack.join(', ')}

**Why this stack works:**
${ideaContext.techStack.map((t: string) => `- **${t}**: Industry standard, great ecosystem, scales well`).join('\n')}

**Alternative Options:**
- **Frontend:** React/Next.js, Vue/Nuxt, or SvelteKit
- **Backend:** Node.js, Python FastAPI, or Go
- **Database:** PostgreSQL, MongoDB, or Supabase
- **Hosting:** Vercel, Railway, or AWS

**For your difficulty level (${ideaContext.difficulty}):** I'd keep the stack simple and use managed services to reduce ops overhead.`;
    }

    if (lower.includes('monetiz') || lower.includes('revenue') || lower.includes('money') || lower.includes('pricing')) {
      return `## Monetization Strategy for "${ideaContext.title}"

**Recommended Model:** Freemium + Usage-based

**Tier Structure:**
| Tier | Price | Features |
|------|-------|----------|
| Free | $0/mo | Basic features, 100 uses/mo |
| Pro | $19/mo | Unlimited use, priority support |
| Team | $49/mo | Collaboration, API access, analytics |
| Enterprise | Custom | SLA, SSO, dedicated support |

**Revenue Projections (Year 1):**
- Month 1-3: Focus on free users (target 500+)
- Month 4-6: Convert 5-10% to Pro ($950-$1900 MRR)
- Month 7-12: Add Team tier, target $5K+ MRR

**Additional Revenue Streams:**
- API access fees
- White-label licensing
- Marketplace integrations`;
    }

    if (lower.includes('student') || lower.includes('education') || lower.includes('university')) {
      return `## Student-Focused Adaptation of "${ideaContext.title}"

**Modified Value Proposition:**
${ideaContext.solution.replace(/\$1/g, 'student workflows')}

**Student-Specific Features:**
- 🎓 .edu email verification for free tier
- 📚 Integration with LMS (Canvas, Moodle)
- 👥 Study group collaboration tools
- 💰 90% student discount pricing

**Go-to-Market:**
- Campus ambassador programs
- University partnerships
- Student hackathon sponsorships
- ProductHunt/HackerNews launches

**Tech Adjustment:** Consider adding a mobile-first PWA since students primarily use phones.`;
    }

    if (lower.includes('low budget') || lower.includes('cheap') || lower.includes('bootstrap')) {
      return `## Bootstrap-Friendly Build Plan for "${ideaContext.title}"

**$0 Stack:**
- **Frontend:** Next.js on Vercel (free tier)
- **Database:** Supabase free tier (500MB)
- **Auth:** Clerk free tier (10K users)
- **Email:** Resend free tier (3K emails/mo)

**Total Monthly Cost:** $0-$20/mo

**Revenue-First Approach:**
1. Build a waitlist landing page (1 day)
2. Get 100 signups before writing code
3. Pre-sell annual plans at 50% discount
4. Use revenue to fund development

**Time Investment:** ~${ideaContext.buildTime} of part-time work`;
    }

    // Generic idea questions
    if (lower.includes('competition') || lower.includes('competitor')) {
      return `## Competitive Landscape for "${ideaContext.title}"

**Category:** ${ideaContext.category}

**To find competitors:**
1. Search ProductHunt for similar tools
2. Check G2/Capterra in the ${ideaContext.category} category
3. Reddit threads in r/${ideaContext.sourceSubreddits[0] || 'startups'}

**Differentiation Strategy:**
- Focus on the specific pain: "${ideaContext.problem.substring(0, 80)}"
- Build for a niche first, then expand
- Superior UX is your moat as a solo builder
- Speed of iteration beats feature completeness

**Trend Score (${ideaContext.trendScore.score}/100):** ${ideaContext.trendScore.growth === 'rising' ? 'Market demand is growing - great timing!' : 'Stable demand - focus on differentiation.'}`;
    }

    return `## About "${ideaContext.title}"

**Problem:** ${ideaContext.problem}

**Solution:** ${ideaContext.solution}

**Trend Score:** ${ideaContext.trendScore.score}/100 (${ideaContext.trendScore.growth})

**Key Details:**
- **Category:** ${ideaContext.category}
- **Difficulty:** ${ideaContext.difficulty}
- **Build Time:** ${ideaContext.buildTime}
- **Validation:** ${ideaContext.validation.mentionCount} mentions found

**Try asking me about:**
- MVP steps and roadmap
- Tech stack recommendations
- Monetization strategy
- How to adapt for students
- Bootstrap-friendly approach
- Competition analysis`;
  }

  // General questions without idea context
  if (lower.includes('trending') || lower.includes('hot')) {
    return `## 🔥 Current Hot Trends

Based on our latest data scans:

1. **AI Wrappers & Agents** - Building specialized AI tools on top of LLMs
2. **Developer Experience** - Tools that make coding faster and less painful
3. **Personal Finance** - Subscription tracking, budgeting automation
4. **Health Tech** - Mental health apps, fitness tracking
5. **No-Code/Low-Code** - Empowering non-technical founders

**Tip:** Use the search above to scan any specific niche for real-time problems people are complaining about!`;
  }

  if (lower.includes('help') || lower.includes('what can')) {
    return `## 🤖 How I Can Help

I'm your AI startup advisor! Here's what I can do:

**With an idea selected:**
- 🗺️ Generate MVP roadmaps
- 💻 Recommend tech stacks
- 💰 Create monetization strategies
- 🎯 Suggest target audiences
- 🏗️ Provide build estimates
- 🔍 Analyze competition

**General questions:**
- 📈 What's trending right now
- 💡 How to validate ideas
- 🚀 Launch strategies
- 📊 Market sizing tips

**Pro tip:** Click the chat icon on any idea card to get context-specific advice!`;
  }

  return `Great question! Here are some thoughts:

${userMessage.length > 20 ? `I see you're asking about "${userMessage.substring(0, 50)}..."` : ''}

**To get the most out of me:**
1. Select a specific idea first (click the 💬 icon on any card)
2. Then ask me about MVP steps, tech stack, monetization, or competition

**Or try asking:**
- "What's trending right now?"
- "How do I validate a startup idea?"
- "What are the best tools for bootstrapped founders?"

I'm here to help you go from idea to shipped product! 🚀`;
}

export async function POST(req: Request) {
  try {
    const { message, ideaContext, history } = await req.json();

    // Simulate thinking delay for realism
    await new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 700));

    const response = generateAIResponse(message, ideaContext, history || []);

    return NextResponse.json({
      success: true,
      response,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Chat Error:', error);
    return NextResponse.json({ success: false, error: 'Chat processing failed' }, { status: 500 });
  }
}
