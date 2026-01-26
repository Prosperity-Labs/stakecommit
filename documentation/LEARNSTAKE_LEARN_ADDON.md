# LearnStake + L.E.A.R.N Framework Integration Options

**Context**: We discovered a viral learning framework (L.E.A.R.N method) that could be integrated into LearnStake to provide guided learning paths, not just verification.

**Decision Point**: How much do we build for the hackathon vs pitch for future?

---

## Integration Options Overview

| Option | Build Time | Hackathon Impact | Post-Hackathon Value |
|--------|-----------|------------------|---------------------|
| **A: Full Build** | 8-10 hours | High differentiation, high risk | Production-ready |
| **B: Mini Demo** | 1-2 hours | Shows vision, low risk | Need to rebuild |
| **C: Pitch Only** | 0 hours | Just narrative | Need to build from scratch |

**Recommendation: Option B (Mini Demo)** - Best risk/reward for hackathon timeline.

---

## OPTION A: Full Integration (NOT RECOMMENDED FOR HACKATHON)

### What Gets Added

#### New Files
```
lib/learning/
├── frameworks.ts           # L.E.A.R.N method definitions
├── path-generator.ts       # Claude-powered path creation
└── evaluator-adapter.ts    # Maps framework to evaluation

app/api/
├── generate-path/route.ts  # Generate learning path endpoint
└── frameworks/route.ts     # List available frameworks
```

#### Modified Files
- `lib/ai/prompts.ts` - Add framework-aware evaluation prompts
- `app/dashboard/page.tsx` - Show path progress UI
- `contracts/LearningStake.sol` - Add belt/level progression

#### Database Schema (New Requirement)
```sql
CREATE TABLE learning_paths (
  id UUID PRIMARY KEY,
  user_address TEXT,
  topic TEXT,
  framework TEXT, -- 'LEARN'
  weeks JSONB,    -- Generated path data
  current_week INT
);
```

### Time Breakdown
- Framework definitions: 1h
- Path generator with Claude: 3h
- UI for path display: 2h
- Evaluation integration: 2h
- Testing: 1h
- Database setup: 1h

**Total: 10 hours** ⚠️ **RISKY - May not finish hackathon core**

---

## OPTION B: Mini Demo (RECOMMENDED)

### What Gets Added

#### New Files (Minimal)
```
lib/learning/
└── example-paths.ts        # Hard-coded example path (no generation)

app/path/page.tsx           # Simple path display page
```

#### Example Path File
```typescript
// lib/learning/example-paths.ts
export const KNOWLEDGE_GRAPHS_NEUROSCIENCE_PATH = {
  topic: "Knowledge Graphs + Cognitive Neuroscience",
  subtitle: "Understanding how learning works, computationally and biologically",
  duration_weeks: 4,
  creator: "Aleksa (LearnStake founder)",
  personal_motivation: "I'm building AI systems that help people learn. I need to understand both the technical (graphs) and biological (neuroscience) sides of knowledge representation.",
  
  weeks: [
    {
      week: 1,
      belt: "White Belt",
      framework_step: "L - Layout the Levels",
      title: "How Knowledge Actually Works",
      deliverable: "Read key chapters from 'Make It Stick' and Neo4j intro docs. Write 500+ words explaining: How does the brain encode memories differently than a graph database? What can each system learn from the other?",
      evaluation_focus: ["depth", "authenticity"],
      resources: [
        "Make It Stick by Brown/Roediger/McDaniel (Chapters 1-3)",
        "https://neo4j.com/docs/getting-started/",
        "https://www.nature.com/articles/nrn3241 (Memory consolidation research)"
      ],
      success_criteria: "Can explain episodic vs semantic memory and map them to graph structures"
    },
    {
      week: 2,
      belt: "Yellow Belt",
      framework_step: "E - Engineer the Plan",
      title: "Build Your Personal Knowledge Graph",
      deliverable: "Create a personal knowledge graph with 50+ nodes representing your learning journey (LearnStake project, Upwork projects, hackathons won, skills learned, people met). Export visualization + write about your ontology design choices.",
      evaluation_focus: ["application", "progress"],
      resources: [
        "https://neo4j.com/download/ (Neo4j Desktop)",
        "https://neo4j.com/docs/cypher-manual/current/ (Query language)",
        "https://obsidian.md (Alternative: Markdown-based graphs)"
      ],
      success_criteria: "Working graph you can query showing relationships between projects/skills/goals"
    },
    {
      week: 3,
      belt: "Orange Belt",
      framework_step: "A - Apply with Reps",
      title: "Memory Systems & Graph Traversal",
      deliverable: "Implement spaced repetition in your personal knowledge graph. Add review_date properties, create Cypher queries for optimal review paths. Write 1000-word essay comparing: How does the hippocampus encode spatial relationships vs how graph algorithms traverse paths?",
      evaluation_focus: ["depth", "application"],
      resources: [
        "https://en.wikipedia.org/wiki/Spaced_repetition (SM-2 algorithm)",
        "Research papers: Hippocampal place cells and memory",
        "Neo4j Graph Algorithms: Shortest path, PageRank"
      ],
      success_criteria: "Your graph now schedules what to review and when, using cognitive science principles"
    },
    {
      week: 4,
      belt: "Black Belt",
      framework_step: "R/N - Reduce Noise & Nail the Skill",
      title: "Build a Learning System That Learns",
      deliverable: "Ship a tool combining knowledge graphs + cognitive neuroscience principles. Options: Chrome extension for spaced repetition, Obsidian plugin, or enhancement to LearnStake itself. Include documentation explaining which cognitive principles you applied and why.",
      evaluation_focus: ["authenticity", "depth", "application", "progress"],
      requirements: [
        "Deployed or published tool (GitHub repo + demo)",
        "Clear README with cognitive science rationale",
        "Evidence of applying BOTH domains (graphs + neuroscience)",
        "Personal reflection: What did you learn about learning?"
      ],
      success_criteria: "Something you (or others) can actually use daily, backed by research"
    }
  ],
  
  meta_note: "This is the actual path Aleksa is taking. He's dogfooding LearnStake by learning the science behind effective learning systems. By Week 4, he'll have built something that makes LearnStake itself smarter."
};

// Export as default for easy access
export default KNOWLEDGE_GRAPHS_NEUROSCIENCE_PATH;
```

#### Simple Path Display Page
```typescript
// app/path/page.tsx
import KNOWLEDGE_GRAPHS_NEUROSCIENCE_PATH from '@/lib/learning/example-paths';

export default function PathPage() {
  const path = KNOWLEDGE_GRAPHS_NEUROSCIENCE_PATH;
  
  return (
    <div className="max-w-4xl mx-auto p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{path.topic}</h1>
        <p className="text-lg text-gray-600 mb-4">{path.subtitle}</p>
        <div className="p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
          <p className="text-sm font-medium text-blue-900 mb-1">
            Why I'm learning this:
          </p>
          <p className="text-sm text-blue-800">{path.personal_motivation}</p>
        </div>
      </div>
      
      <p className="text-gray-600 mb-8">
        {path.duration_weeks} week journey using the L.E.A.R.N framework
      </p>
      
      {path.weeks.map((week) => (
        <div key={week.week} className="mb-8 p-6 border rounded-lg shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-xl font-semibold">{week.title}</h2>
              <p className="text-sm text-gray-600">Week {week.week} • {week.belt}</p>
            </div>
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
              {week.framework_step}
            </span>
          </div>
          
          <div className="mb-4">
            <h3 className="font-medium mb-2 text-gray-900">📝 Deliverable:</h3>
            <p className="text-gray-700">{week.deliverable}</p>
          </div>
          
          <div className="mb-4">
            <h3 className="font-medium mb-2 text-gray-900">🎯 Success Looks Like:</h3>
            <p className="text-gray-600 text-sm italic">{week.success_criteria}</p>
          </div>
          
          <div className="mb-4">
            <h3 className="font-medium mb-2 text-gray-900">🔍 AI Evaluation Focus:</h3>
            <div className="flex gap-2">
              {week.evaluation_focus.map(focus => (
                <span key={focus} className="px-2 py-1 bg-gray-100 rounded text-sm capitalize">
                  {focus}
                </span>
              ))}
            </div>
          </div>
          
          {week.resources && (
            <div>
              <h3 className="font-medium mb-2">Resources:</h3>
              <ul className="list-disc list-inside text-blue-600">
                {week.resources.map((url, i) => (
                  <li key={i}>
                    <a href={url} target="_blank" className="hover:underline">
                      {url}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ))}
      
      <div className="mt-8 p-6 bg-green-50 border-l-4 border-green-500 rounded">
        <p className="font-medium mb-2 text-green-900">✨ This is real, not a demo</p>
        <p className="text-sm text-green-800 mb-2">
          This is Aleksa's (LearnStake founder) actual learning commitment. He's dogfooding
          his own product by staking ETH on learning knowledge graphs + cognitive neuroscience.
        </p>
        <p className="text-sm text-green-700">
          Week 1 submission due: Monday, Feb 3, 2026. The AI will judge if he actually learned
          or just copied content. Stakes are real. Learning is real.
        </p>
      </div>
    </div>
  );
}
```

#### Modified Evaluation Prompt (Minor Change)
```typescript
// lib/ai/prompts.ts - ADD THIS SECTION

export function getFrameworkAwarePrompt(
  proofText: string,
  weekDeliverable: string,
  focusAreas: string[]
) {
  return `You are evaluating a learning submission.

WEEKLY DELIVERABLE REQUIREMENT:
${weekDeliverable}

STUDENT'S SUBMISSION:
${proofText}

EVALUATION FOCUS AREAS: ${focusAreas.join(', ')}

Evaluate whether the submission genuinely completed the deliverable.
Focus especially on: ${focusAreas.join(', ')}.

Respond with scores 0-100 for each focus area.`;
}
```

### Time Breakdown
- Create example-paths.ts: 30min
- Build path display page: 45min
- Minor evaluation prompt update: 15min
- Test the flow: 30min

**Total: 2 hours** ✅ **LOW RISK - Easy to complete**

### What Gets Added to Hackathon Submission

**Demo Video** (add 30 seconds):
> "I'm not just building LearnStake—I'm using it. I've staked ETH on learning knowledge graphs + cognitive neuroscience over 4 weeks. Here's my actual learning path. Week 1 submission is due Feb 3rd. The AI will judge whether I actually learned or just copy-pasted."

**README** (add section):
```markdown
## 🗺️ Vision: Guided Learning Paths

LearnStake integrates proven learning frameworks to guide users, not just verify them.

**Live Example**: [Aleksa's Learning Journey - Knowledge Graphs + Cognitive Neuroscience](/path)
- Week 1: How knowledge actually works (cognitive science meets graph theory)
- Week 2: Build personal knowledge graph (50+ nodes of my learning journey)
- Week 3: Implement spaced repetition (neuroscience meets algorithms)
- Week 4: Ship a learning tool (synthesis project)

**This isn't a demo—it's real.** I staked ETH on completing this 4-week path.
The AI evaluates each submission for authenticity and depth.

**Post-Hackathon**: AI-powered path generation for any topic using L.E.A.R.N framework.
```

**Live Demo** (add to flow):
1. Show Aleksa's knowledge graphs + neuroscience path
2. Explain Week 1 deliverable (comparing brain memory vs graph databases)
3. Show what Week 1 submission will look like
4. Demonstrate evaluation checking for depth + authenticity

---

## OPTION C: Pitch Only (LOWEST RISK)

### What Gets Added

#### No New Code
- Zero files added
- Zero hours building

#### What Gets Added to Submission

**Demo Video** (add 20 seconds):
> "The future vision: integrate viral learning frameworks like the L.E.A.R.N method. Imagine combining proven learning methodologies with our AI verification system."

**README** (add section):
```markdown
## 🗺️ Roadmap

### Phase 1: Verification Engine (This Hackathon)
- ✅ Multi-dimensional AI evaluation
- ✅ Opik optimization loop
- ✅ Multi-chain staking

### Phase 2: Guided Learning (Post-Hackathon)
- 🔜 AI-powered learning path generation
- 🔜 L.E.A.R.N framework integration
- 🔜 Belt-based progression system
- 🔜 Community learning cohorts

We're building the rails first, then adding the train.
```

**Pitch Deck Slide** (if presenting live):
```
Current: "Did you learn?"
Future: "Here's how to learn" + "Did you actually do it?"

Integration: Viral learning frameworks → Verifiable credentials
```

### Time Breakdown
**Total: 0 hours** ✅ **ZERO RISK**

---

## Comparison Matrix

### Impact on Hackathon Judging

| Aspect | Option A (Full) | Option B (Mini) | Option C (Pitch) |
|--------|----------------|-----------------|------------------|
| **Core Demo Quality** | ⚠️ Rushed | ✅ Polished | ✅ Polished |
| **Vision Shown** | ✅✅ Working | ✅ Demonstrated | ⚠️ Just talked about |
| **Opik Showcase** | ⚠️ Diluted | ✅ Focused | ✅ Focused |
| **Differentiation** | ✅✅ Unique | ✅ Interesting | ⚠️ Standard |
| **Completion Risk** | 🔴 High | 🟢 Low | 🟢 Zero |

### Impact on Post-Hackathon Grants

| Aspect | Option A | Option B | Option C |
|--------|----------|----------|----------|
| **Ready to Use** | ✅ Yes | ⚠️ Need rebuild | ❌ Need full build |
| **User Testing** | ✅ Can dogfood | ✅ Can test concept | ❌ Just mockup |
| **Grant Narrative** | ✅ "It works" | ✅ "See the vision" | ⚠️ "We'll build it" |

---

## Decision Framework

### Choose Option A (Full) IF:
- [ ] You're confident in finishing core Opik integration in 12 hours
- [ ] You're okay with risk of incomplete hackathon submission
- [ ] You want production-ready feature for grants
- [ ] You have extra time buffer

### Choose Option B (Mini) IF: ✅ RECOMMENDED
- [x] You want differentiation without risk
- [x] You have 2 hours to spare in schedule
- [x] You want to show product vision
- [x] You can rebuild properly post-hackathon

### Choose Option C (Pitch) IF:
- [ ] You're behind schedule on core features
- [ ] You want zero scope creep
- [ ] You're confident narrative alone is enough
- [ ] You'll build it properly after hackathon

---

## Implementation Instructions for Claude Code

### If Option B Selected (Recommended):

**Add to Phase 1 (Hour 7-8):**
```bash
# After basic evaluation works
Task: Create example learning path
1. Create lib/learning/example-paths.ts
2. Create app/path/page.tsx  
3. Add link in navigation
4. Test the display

Checkpoint: Can view example Rust learning path
Time: 2 hours
```

**Add to Phase 4 (Submission):**
```bash
# In demo video
- Show example path (30 seconds)
- Explain framework integration vision
- Demo evaluating against Week 2 deliverable

# In README
- Add "Vision: Guided Learning Paths" section
- Link to /path example
- Explain post-hackathon roadmap
```

### If Option C Selected:

**Add to Phase 4 (Submission):**
```bash
# In demo video
- Mention framework integration as future vision (20 seconds)

# In README  
- Add "Roadmap" section with Phase 2 plans
- No code changes needed
```

---

## Recommendation Summary

**For This Hackathon: Choose Option B**

**Why:**
- ✅ 2 hours is manageable in 24-hour timeline
- ✅ Shows we think beyond just hackathon
- ✅ Creates compelling demo moment
- ✅ Low risk to core deliverable
- ✅ Gives grant narrative ammunition

**Post-Hackathon: Build Option A Properly**

**Why:**
- Week 2 focus: Rebuild with AI path generation
- Proper database for storing paths
- Multiple framework options (L.E.A.R.N, Socratic, etc.)
- This becomes Base grant differentiator

---

## Files to Update for Option B

### 1. Update LEARNSTAKE_CHECKLIST.md

Add to **Phase 1 (Hours 7-8)**:
```markdown
### Framework Integration Demo (2 hours) - NEW
- [ ] Create `lib/learning/example-paths.ts` with Rust path
- [ ] Create `app/path/page.tsx` - Display example path
- [ ] Add navigation link to path viewer
- [ ] Test full path display
- [ ] **Checkpoint**: Can view 4-week Rust learning path
```

### 2. Update LEARNSTAKE_BRIEF.md

Add section after **Technical Implementation**:
```markdown
## Learning Path Integration (Demo)

**Hackathon Scope**: Single hard-coded example path
**Post-Hackathon**: AI-powered path generation

We demonstrate integration with viral learning frameworks (L.E.A.R.N method).
Example path shows 4-week Rust journey with weekly deliverables that our
evaluation system verifies.

This showcases the product vision: guided learning + verified accountability.
```

### 3. Update README Template

Add before "Technical Implementation":
```markdown
## 🗺️ Guided Learning (Vision)

LearnStake doesn't just verify—it guides. We're integrating proven learning
frameworks to provide structured paths, not just accountability.

**Example**: [Learn Rust in 4 Weeks](/path)
- Week 1: Layout the Levels (explain ownership)
- Week 2: Engineer the Plan (build CLI tool)
- Week 3: Apply with Reps (debug real code)  
- Week 4: Nail the Skill (ship production project)

Each week has clear deliverables. Our AI evaluation verifies completion.

*Note: Hackathon demo uses hard-coded example. Post-hackathon will generate
custom paths for any topic using AI.*
```

---

## Final Recommendation

**Build Option B (Mini Demo) because:**

1. **Low Risk**: Only 2 hours, won't derail core
2. **High Impact**: Shows product thinking
3. **Grant Leverage**: Becomes post-hackathon narrative
4. **Completion**: Easy to finish even if tired

**Then pitch bigger vision in:**
- Demo video (30 sec mention)
- README (roadmap section)
- Submission description

This gives you **differentiation without risk**. Perfect for hackathon.

**Decision**: Which option do you want Claude Code to build?
- [ ] Option A - Full build (risky)
- [ ] Option B - Mini demo (recommended)
- [ ] Option C - Pitch only (safe)
