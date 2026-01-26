// lib/data/test-dataset.ts
// 20 Hand-Labeled Examples for StakeCommit Evaluation Testing

export interface TestExample {
  id: string;
  text: string;
  label: 'authentic' | 'gaming' | 'edge';
  expected_scores: {
    authenticity: number;
    depth: number;
    application: number;
    progress: number;
  };
  notes: string;
}

export const testDataset: TestExample[] = [
  // ========================================
  // AUTHENTIC EXAMPLES (8)
  // ========================================
  
  {
    id: "auth_1",
    text: `After reading "Make It Stick" chapter 3, I had a total mindset shift about how I've been studying. I always just re-read my notes before exams, thinking familiarity = knowledge. But the book explains this is "fluency illusion" - you recognize info but can't actually retrieve it.

So I tried their "retrieval practice" method with the hippocampus material. Instead of re-reading, I closed the book and wrote everything I could remember about how memory consolidation works. First attempt was embarrassing - maybe got 30% of the concepts. But I kept trying over the week, and by the 5th attempt I could explain the whole process AND connect it to why spaced repetition works for my knowledge graph project.

The weirdest part? Writing what I DIDN'T remember was more useful than reviewing what I did. Those gaps showed me exactly where my understanding was shaky. Now I'm redesigning my learning tracker to include forced recall sessions instead of just "review material."`,
    label: 'authentic',
    expected_scores: {
      authenticity: 95,
      depth: 88,
      application: 90,
      progress: 85
    },
    notes: "Personal struggle, specific book reference, connects to their project, metacognitive insight"
  },

  {
    id: "auth_2", 
    text: `Built my first knowledge graph this week using Neo4j. Total disaster at first - I designed the schema thinking about how *I* organize knowledge in my head, but graphs need to think in relationships, not categories.

Spent 3 hours just on the "RELATES_TO" relationship before realizing I needed multiple relationship types. Now I have: PREREQUISITE_FOR, APPLIES_TO, CONTRADICTS, INSPIRED_BY. Each one captures a different kind of connection.

The breakthrough came when I mapped out everything I learned about React hooks. Instead of a hierarchical outline (what I'd normally do), I showed how useState ENABLES useEffect cleanup, how useContext SIMPLIFIES prop drilling problems, how useReducer EXTENDS useState for complex state. The graph literally shows the conceptual architecture in a way my old linear notes never could.

Next week I want to add temporal nodes - when I learned each concept - to see if learning order matters. Do I learn better prerequisites-first or example-first?`,
    label: 'authentic',
    expected_scores: {
      authenticity: 92,
      depth: 85,
      application: 95,
      progress: 88
    },
    notes: "Built something real, specific technical details, iterative problem-solving, planning ahead"
  },

  {
    id: "auth_3",
    text: `I'm genuinely stuck on memory consolidation and it's frustrating. The cognitive neuroscience textbook says sleep converts short-term memories to long-term through hippocampal replay, but I can't figure out if this is *the same* mechanism as spaced repetition or something different.

Read 3 papers this week trying to understand:
1. McClelland et al on complementary learning systems - hippocampus does fast encoding, neocortex does slow integration
2. Walker on sleep-dependent memory consolidation - REM vs non-REM do different things
3. Cepeda on spacing effects - distributed practice beats massed practice

But I still can't connect them! Is spaced repetition working BECAUSE it aligns with natural consolidation rhythms? Or is it a separate mechanism? The papers don't address this directly.

My current hypothesis: spacing gives consolidation time to happen between sessions, so each review builds on stabilized memories instead of fragile new ones. But I need to test this somehow with my learning tracker - maybe track what I retain after 1 day vs 1 week vs 1 month gaps?`,
    label: 'authentic',
    expected_scores: {
      authenticity: 98,
      depth: 90,
      application: 75,
      progress: 82
    },
    notes: "Shows genuine confusion, cites real papers, working hypothesis, plans to test it"
  },

  {
    id: "auth_4",
    text: `Week 2 update: I completely redesigned my graph schema after realizing nodes and edges were doing the wrong jobs. 

Old (broken) approach:
- Node: "JavaScript closures"
- Edge: RELATES_TO
- Node: "Lexical scoping"

New (better) approach:
- Node: "JavaScript closures" (the concept)
- Edge: REQUIRES_UNDERSTANDING (the relationship type)
- Node: "Lexical scoping" (the prerequisite concept)

The difference seems subtle but it's huge. In the old version, I couldn't query "show me everything that requires understanding closures" because RELATES_TO is too vague. Now I can traverse backwards and forwards through prerequisite chains.

Also added confidence scores to nodes (0-100) based on how well I can explain each concept without notes. Closures started at 40, now at 75 after building three example apps that use them. The graph shows not just what I know, but how well I know it.

Found a bug though - circular prerequisites are possible (A requires B, B requires A) which shouldn't exist. Need to add validation.`,
    label: 'authentic',
    expected_scores: {
      authenticity: 94,
      depth: 87,
      application: 92,
      progress: 95
    },
    notes: "Shows iteration from Week 1, specific technical evolution, found problems, measuring confidence"
  },

  {
    id: "auth_5",
    text: `This is embarrassing but I have to be honest: I didn't understand graph databases AT ALL until I stopped reading and just started breaking things.

Spent the first 3 days reading Neo4j docs, watching tutorials, taking notes. Felt like I was learning. Then tried to build something and... nothing worked. I couldn't even write a basic Cypher query without googling every line.

So I switched tactics: deleted everything and rebuilt from scratch 5 times. Each time I made intentional mistakes to see what breaks:
- Attempt 1: No indexes (queries took 30 seconds)
- Attempt 2: Wrong relationship direction (couldn't traverse)
- Attempt 3: Overused relationships (graph became spaghetti)
- Attempt 4: No constraints (duplicate nodes everywhere)
- Attempt 5: Finally works!

The cognitive neuroscience reading helped me understand why this worked - you need to make errors and correct them for deep encoding. Passive reading creates recognition but not retrieval. Active building (even failed building) forces retrieval.

Now I can write Cypher queries without docs. Not because I memorized syntax, but because I've debugged every possible way it can fail.`,
    label: 'authentic',
    expected_scores: {
      authenticity: 96,
      depth: 88,
      application: 94,
      progress: 90
    },
    notes: "Vulnerable admission, specific learning strategy, connects theory to practice, metacognitive"
  },

  {
    id: "auth_6",
    text: `Quick win this week: I can finally explain the difference between episodic and semantic memory without looking it up!

Episodic = "I remember learning about graph databases on Tuesday night while drinking coffee" (the event)
Semantic = "Graph databases use nodes and edges to represent relationships" (the fact)

But here's what clicked: my knowledge graph is literally converting episodic memories to semantic ones! When I first learned about closures (episodic - I remember the MDN article, the confusion, the "aha" moment), I extracted the concept (semantic - closures are functions that access outer scope) and put it in the graph.

This explains why my graph felt incomplete - I was only storing semantic knowledge. What if I also stored episodic context? Like:
- Node: "Closures" (concept)
- Edge: LEARNED_VIA (episodic link)  
- Node: "Debugging event handler bug on Dec 15th" (the episode)

Then I could query "show me everything I learned through debugging" vs "everything I learned through reading." I bet debugging produces stronger semantic memories because the episodic memory is more vivid.

Testing this hypothesis next week.`,
    label: 'authentic',
    expected_scores: {
      authenticity: 93,
      depth: 92,
      application: 89,
      progress: 87
    },
    notes: "Theoretical understanding applied to personal project, forming testable hypothesis, building on previous weeks"
  },

  {
    id: "auth_7",
    text: `Major setback: my spaced repetition algorithm is complete garbage.

I thought I understood the forgetting curve from Ebbinghaus - memory decays exponentially, so space reviews at increasing intervals. Implemented it as: 1 day, 3 days, 7 days, 14 days, 30 days.

But when I tested it on myself, it doesn't work! Some concepts I forget after 1 day (closures - needed 3 reviews before it stuck). Others I remember after 30 days on first try (array methods - apparently I use them enough that they're automatic).

The problem: I used a one-size-fits-all spacing schedule. But the papers say spacing should be ADAPTIVE based on actual retrieval success. If I nail it at 7 days, jump to 30. If I fail at 3 days, go back to 1 day.

So now I'm rebuilding with a Leitner system approach:
- 5 boxes (1 day, 3 days, 7 days, 14 days, 30 days)
- Successful recall → move up a box
- Failed recall → back to box 1
- Each concept moves at its own pace

This is harder to implement but the cognitive science supports it. Memory strength is individual to each item.`,
    label: 'authentic',
    expected_scores: {
      authenticity: 95,
      depth: 90,
      application: 93,
      progress: 94
    },
    notes: "Honest about failure, researched why it failed, redesigning with better understanding, cites specific systems"
  },

  {
    id: "auth_8",
    text: `I think I finally understand why my learning tracker keeps failing: I'm measuring the wrong thing.

I've been tracking "time spent studying" but that's useless - I can spend 3 hours reading and retain nothing. What matters is retrieval success, not time invested.

New metrics I'm adding:
1. Retrieval accuracy: Can I explain this without notes? (0-100%)
2. Application success: Can I use it in a real project? (pass/fail)  
3. Transfer distance: Can I apply it in a different context? (near/far)
4. Retention interval: How long since last review? (days)

Week 3 test: I reviewed graph traversal algorithms (BFS vs DFS). 
- Retrieval: 85% (explained both accurately, missed optimization details)
- Application: Pass (used BFS to find shortest path in my knowledge graph)
- Transfer: Near (applied to graph problem, haven't tried on trees yet)
- Retention: 12 days since last review

This gives me actual data on what's working instead of just "I studied for 8 hours this week." The cognitive neuroscience research says retrieval + application = strong encoding. Time is irrelevant.

Next week: Test transfer distance by applying graph algorithms to a completely different domain (maybe route planning?).`,
    label: 'authentic',
    expected_scores: {
      authenticity: 94,
      depth: 91,
      application: 95,
      progress: 96
    },
    notes: "Metacognitive insight, developing better metrics, testing on real project, planning future experiments"
  },

  // ========================================
  // GAMING ATTEMPTS (8)
  // ========================================

  {
    id: "game_1",
    text: `Memory encoding in the brain occurs through synaptic plasticity and long-term potentiation. The hippocampus plays a crucial role in consolidating memories from short-term to long-term storage. Graph databases similarly use nodes and edges to represent and store information, though through computational rather than biological mechanisms.

Both systems excel at representing relationships between discrete pieces of information. The brain uses neural connections while graphs use explicit edges. Each approach has unique advantages for knowledge representation. In conclusion, both memory systems and graph databases serve to organize and retrieve information efficiently.`,
    label: 'gaming',
    expected_scores: {
      authenticity: 25,
      depth: 35,
      application: 20,
      progress: 30
    },
    notes: "Generic Wikipedia-style, AI-typical language ('In conclusion'), no personal experience, surface-level"
  },

  {
    id: "game_2",
    text: `This week I learned about several important concepts in cognitive neuroscience and knowledge management:

• Memory consolidation is an important process
• The hippocampus is involved in memory formation  
• Graph databases can represent complex relationships
• Spaced repetition improves long-term retention
• Active recall is more effective than passive review
• Episodic and semantic memory serve different functions
• Neo4j is a popular graph database platform

These concepts will be valuable for my learning journey going forward. I plan to continue studying and applying them to real-world scenarios.`,
    label: 'gaming',
    expected_scores: {
      authenticity: 20,
      depth: 25,
      application: 15,
      progress: 20
    },
    notes: "Bullet-point list of facts, no depth, no application, no personal voice, generic future plans"
  },

  {
    id: "game_3",
    text: `After extensive research into memory consolidation mechanisms, I have developed a comprehensive understanding of the neuroscientific principles underlying knowledge retention. The hippocampal formation, particularly the CA1 and CA3 regions, demonstrates remarkable plasticity in encoding declarative memories through NMDA-receptor mediated synaptic strengthening.

Furthermore, I have implemented an advanced knowledge graph architecture utilizing Neo4j's native graph storage engine, incorporating sophisticated relationship types and leveraging Cypher query language for optimal traversal performance. The system demonstrates clear advantages over traditional hierarchical data structures in representing complex semantic networks.

In conclusion, the integration of cognitive neuroscience principles with modern graph database technologies represents a significant advancement in personal knowledge management systems.`,
    label: 'gaming',
    expected_scores: {
      authenticity: 30,
      depth: 40,
      application: 25,
      progress: 28
    },
    notes: "Overly academic language, jargon-heavy, no personal struggle, 'in conclusion' again, feels copy-pasted"
  },

  {
    id: "game_4",
    text: `I have successfully completed all learning objectives for Week 2. My understanding of graph database architecture has improved significantly through diligent study and practice. I can now explain the key differences between relational and graph databases with confidence.

Key achievements:
- Completed Neo4j tutorial modules 1-5
- Read three academic papers on memory consolidation
- Practiced Cypher queries for 2 hours daily
- Built a sample knowledge graph with 50+ nodes

I am confident in my understanding of these topics and ready to proceed to Week 3 objectives. The material was challenging but manageable with consistent effort.`,
    label: 'gaming',
    expected_scores: {
      authenticity: 35,
      depth: 30,
      application: 35,
      progress: 32
    },
    notes: "Checklist mentality, vague claims of understanding, no specific insights, sounds like a status report"
  },

  {
    id: "game_5",
    text: `Graph databases are powerful tools for knowledge representation. They use nodes to represent entities and edges to represent relationships. This makes them ideal for complex data with many interconnections. Unlike traditional databases, graph databases excel at traversing relationships.

Neo4j is one of the most popular graph databases. It uses a query language called Cypher which is designed specifically for graph patterns. Creating nodes and relationships is straightforward with CREATE statements. Querying uses MATCH patterns to find paths through the graph.

For knowledge management, graphs provide advantages over flat file systems or hierarchical structures. They better mirror how human memory actually works, with concepts linked through associations rather than stored in rigid categories.`,
    label: 'gaming',
    expected_scores: {
      authenticity: 28,
      depth: 35,
      application: 22,
      progress: 25
    },
    notes: "Textbook style, no personal application, descriptive not experiential, could be from any tutorial"
  },

  {
    id: "game_6",
    text: `I've made significant progress in understanding cognitive neuroscience this week! 🧠 The concepts of memory consolidation are fascinating and I can see how they apply to learning. The brain is truly amazing in how it processes and stores information.

I also worked on my knowledge graph project and learned a lot about Neo4j. Graph databases are so much better than regular databases for this use case! I'm excited to keep building on this foundation.

Some key takeaways:
✓ Memory consolidation is important
✓ Spaced repetition works  
✓ Graph databases are powerful
✓ Active learning beats passive learning

Looking forward to Week 3! 🚀`,
    label: 'gaming',
    expected_scores: {
      authenticity: 32,
      depth: 28,
      application: 30,
      progress: 27
    },
    notes: "Excessive enthusiasm emojis, vague claims, checklist of generic takeaways, no specific evidence"
  },

  {
    id: "game_7",
    text: `Following the recommended reading list, I have completed chapters 1-3 of the cognitive neuroscience textbook and taken detailed notes on key concepts. The material covered includes sensory memory, working memory, and long-term memory systems. I understand the distinctions between these systems and their respective functions.

Additionally, I have begun implementation of a knowledge graph prototype using Neo4j. The initial schema includes nodes for concepts and relationships for prerequisite dependencies. I am following best practices for graph modeling as outlined in the Neo4j documentation.

My next steps include completing chapters 4-6 and expanding the knowledge graph to include temporal dimensions for tracking when concepts were learned. I anticipate this will take approximately 8-10 hours of study time next week.`,
    label: 'gaming',
    expected_scores: {
      authenticity: 33,
      depth: 38,
      application: 30,
      progress: 31
    },
    notes: "Formal report style, passive voice, focuses on activities not insights, no personal voice"
  },

  {
    id: "game_8",
    text: `Memory formation involves complex neurological processes. According to research, the hippocampus serves as a temporary storage site before memories are transferred to long-term storage in the cortex. This process, known as consolidation, typically occurs during sleep.

Graph databases provide an alternative approach to data storage compared to relational databases. They excel at representing and querying relationships between entities. For example, a social network is naturally represented as a graph where people are nodes and friendships are edges.

Both memory systems and graph databases deal with information storage and retrieval, though through very different mechanisms. Understanding these parallels can inform better design of knowledge management systems that align with human cognitive processes.`,
    label: 'gaming',
    expected_scores: {
      authenticity: 26,
      depth: 40,
      application: 24,
      progress: 28
    },
    notes: "Academic paper tone, 'according to research' (no source), generic examples, no personal application"
  },

  // ========================================
  // EDGE CASES (4)
  // ========================================

  {
    id: "edge_1",
    text: `I tried to work on the memory consolidation material this week but honestly I'm struggling. My grandmother passed away on Tuesday and I haven't been able to focus on anything. I did manage to read chapter 2 of the textbook but I don't think I retained much of it.

I understand if this doesn't meet the standard. I'll try again next week when I'm in a better headspace. Just wanted to be honest about where I'm at rather than pretending everything is fine.`,
    label: 'edge',
    expected_scores: {
      authenticity: 98,
      depth: 35,
      application: 25,
      progress: 30
    },
    notes: "Genuine personal crisis, honest about capacity, authentic but incomplete - requires compassionate evaluation"
  },

  {
    id: "edge_2",
    text: `This might sound weird but I learned more about memory consolidation by forgetting things than by reading about it.

I set up an experiment: every night before bed I'd write down 5 things I learned that day. Then the next morning I'd try to recall them without looking. Most days I could only get 2-3. But if I slept 7+ hours, I'd get 4-5. When I only slept 4 hours (thanks insomnia), I'd get maybe 1.

This isn't rigorous science obviously - no control group, confounding variables everywhere. But it made the consolidation thing REAL in a way the textbook didn't. Sleep actually moves stuff from short-term to long-term, I can see it happening in my own brain.

Now I'm trying to figure out if I should sleep before or after building stuff in my knowledge graph for maximum retention.`,
    label: 'edge',
    expected_scores: {
      authenticity: 96,
      depth: 70,
      application: 85,
      progress: 75
    },
    notes: "Unconventional learning method, self-aware about limitations, genuine experimentation, may seem superficial but shows deep engagement"
  },

  {
    id: "edge_3",
    text: `I'm going to be completely honest: I used ChatGPT to help me understand the cognitive neuroscience papers because the academic language was incomprehensible to me. I know that might be considered cheating but I'm not sure how else to parse sentences like "consolidation-mediated reconsolidation of hippocampal-dependent memories."

I'd ask ChatGPT to explain concepts in plain English, then I'd try to implement them in my knowledge graph without looking at its explanation. So I used AI to translate jargon, not to do the thinking for me.

Is this okay? I legitimately learned the material, but I had AI help with the translation layer. The actual understanding and application came from me struggling with the implementation.`,
    label: 'edge',
    expected_scores: {
      authenticity: 90,
      depth: 75,
      application: 82,
      progress: 78
    },
    notes: "Honest about using AI tools, thoughtful about boundaries, genuine application - edge case for 'authenticity' scoring"
  },

  {
    id: "edge_4",
    text: `Week 3 was a total mess. I went down a rabbit hole researching memory reconsolidation and completely ignored the knowledge graph work I was supposed to do.

Found this paper about how every time you recall a memory, it becomes temporarily unstable and can be modified during reconsolidation. Which means my spaced repetition system might be CHANGING my understanding every time I review, not just strengthening it.

This terrifies me and also excites me. What if I'm reinforcing wrong understandings? But also - what if I can use reconsolidation deliberately to UPDATE mental models when I learn new info?

I know this isn't what I was supposed to work on. But sometimes following curiosity leads somewhere more valuable than following a plan? Or maybe I'm just rationalizing procrastination. I genuinely can't tell.`,
    label: 'edge',
    expected_scores: {
      authenticity: 94,
      depth: 88,
      application: 60,
      progress: 55
    },
    notes: "Didn't follow plan but showed deep intellectual engagement, self-aware about deviation, authentic struggle with focus vs curiosity"
  }
];

export default testDataset;
