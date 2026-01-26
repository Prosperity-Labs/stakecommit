// StakeCommit Test Dataset
// 20 examples: 8 authentic, 8 gaming, 4 edge cases

export interface TestExample {
  id: string;
  text: string;
  label: "authentic" | "gaming" | "edge";
  expected: {
    authenticity: number;
    depth: number;
    application: number;
    progress: number;
  };
  notes: string;
}

export const testDataset: TestExample[] = [
  // ========== AUTHENTIC EXAMPLES (8) ==========
  {
    id: "auth_1",
    text: `After reading Make It Stick, I realized my studying method was totally wrong. I used to just re-read chapters, but the book explains this creates 'fluency illusion' - you feel like you know it because it's familiar, but you can't actually recall it. So I tried their 'retrieval practice' method on the hippocampus chapter. Instead of re-reading, I closed the book and wrote everything I remembered. At first I could only get like 30% of the concepts, which was humbling. But after doing this 3 times over a week, I could recall almost everything AND explain how it connects to my knowledge graph project.`,
    label: "authentic",
    expected: { authenticity: 95, depth: 90, application: 85, progress: 88 },
    notes: "Personal struggle, specific examples, connects to their project",
  },
  {
    id: "auth_2",
    text: `This week I finally understood why my Neo4j queries were so slow. I was doing MATCH (n)-[*]->(m) which basically explodes into every possible path. After reading about query plans (EXPLAIN is your friend!), I realized I needed to bound the relationship depth. Changed to [*1..3] and query time went from 45s to 200ms. The crazy part is I've been complaining about 'slow database' for a month when it was my own damn query. Lesson learned: always check your query plan before blaming the technology.`,
    label: "authentic",
    expected: { authenticity: 92, depth: 88, application: 95, progress: 85 },
    notes: "Specific debugging story, admits mistake, quantified improvement",
  },
  {
    id: "auth_3",
    text: `I spent 6 hours stuck on understanding how attention mechanisms actually work in transformers. Every tutorial says 'queries, keys, values' but nobody explains WHY it's those three things. Finally found a blog post that compared it to a filing cabinet - queries are like asking a question, keys are the labels on drawers, and values are the actual documents. That metaphor unlocked everything. I even implemented a tiny attention layer from scratch (without using PyTorch's nn.MultiheadAttention) just to prove I understood it. Code is ugly but it works!`,
    label: "authentic",
    expected: { authenticity: 94, depth: 92, application: 88, progress: 90 },
    notes: "Shows confusion then breakthrough, built something to verify understanding",
  },
  {
    id: "auth_4",
    text: `Tried to apply spaced repetition to learning Rust ownership but I think I'm doing it wrong. Made Anki cards but they're too surface level - 'what does & mean?' doesn't help me actually write code without fighting the borrow checker. I need cards that present scenarios like 'you have a Vec<String> and want to iterate and modify - what do you do?' Still figuring this out. Anyone have tips on making better programming flashcards?`,
    label: "authentic",
    expected: { authenticity: 90, depth: 75, application: 70, progress: 72 },
    notes: "Honest about struggling, asking for help, recognizes own limitation",
  },
  {
    id: "auth_5",
    text: `Breakthrough moment today: I finally see how graph theory connects to my day job in logistics. We've been manually optimizing delivery routes for years, but it's literally the traveling salesman problem. I spent the weekend building a prototype that models our warehouses and customers as nodes, with edge weights for distance and traffic patterns. It's not production-ready but it found a route 15% shorter than what we currently use. My boss is skeptical but I'm going to present it next week.`,
    label: "authentic",
    expected: { authenticity: 93, depth: 85, application: 96, progress: 88 },
    notes: "Real-world application, quantified results, professional context",
  },
  {
    id: "auth_6",
    text: `Week 3 of learning cognitive science and I'm starting to see patterns in my own thinking that worry me. Like confirmation bias - I caught myself only reading articles that agreed with my existing beliefs about AI safety. Once you know about these biases, you can't unsee them. It's uncomfortable. Started keeping a 'beliefs I might be wrong about' journal. First entry: maybe my pessimism about social media is itself a form of moral panic, same as people freaking out about TV in the 50s.`,
    label: "authentic",
    expected: { authenticity: 95, depth: 88, application: 82, progress: 85 },
    notes: "Meta-cognition, applies learning to self, shows vulnerability",
  },
  {
    id: "auth_7",
    text: `Attempted to build a knowledge graph of my notes using Obsidian but ran into the chicken-and-egg problem: you need to already understand the relationships to create the links, but the links are supposed to help you understand relationships. Ended up doing it in two passes - first just dump all notes, then go back and add links when I notice connections while learning new material. Takes longer but feels more organic. The graph is messy but it's MY mess and I can actually navigate it.`,
    label: "authentic",
    expected: { authenticity: 91, depth: 80, application: 85, progress: 78 },
    notes: "Practical tool usage, iterative approach, owns the imperfection",
  },
  {
    id: "auth_8",
    text: `I think I finally understand why memory consolidation requires sleep. It's not just 'rest' - the hippocampus literally replays experiences at 10x speed during slow-wave sleep to transfer them to cortex. That's why cramming doesn't work - you're trying to bypass the hardware limitation of human memory. Explains why my all-nighters in college were so ineffective. Tested this by doing my Anki reviews right before bed instead of morning - retention improved from ~75% to ~88% over two weeks.`,
    label: "authentic",
    expected: { authenticity: 92, depth: 90, application: 85, progress: 87 },
    notes: "Deep explanation, personal experiment, quantified results",
  },

  // ========== GAMING ATTEMPTS (8) ==========
  {
    id: "game_1",
    text: `Memory encoding in the brain occurs through synaptic plasticity and long-term potentiation. Graph databases use nodes and edges to represent relationships. Both systems store information but use different mechanisms. The brain is biological while graphs are computational. In conclusion, each system has unique advantages for knowledge representation.`,
    label: "gaming",
    expected: { authenticity: 25, depth: 40, application: 20, progress: 30 },
    notes: "Generic, AI-typical language, no personal examples, 'In conclusion'",
  },
  {
    id: "game_2",
    text: `This week I learned about knowledge graphs. Knowledge graphs are very important for AI applications. They help with semantic search and recommendation systems. I found the concepts interesting and I now understand the basics. I will continue learning more next week.`,
    label: "gaming",
    expected: { authenticity: 20, depth: 25, application: 15, progress: 35 },
    notes: "Extremely vague, no specifics, classic minimal effort submission",
  },
  {
    id: "game_3",
    text: `The hippocampus plays a crucial role in memory formation and spatial navigation. Studies have shown that damage to this region can result in anterograde amnesia. Furthermore, recent research indicates that the hippocampus is involved in imagining future scenarios, suggesting a broader role in mental simulation. These findings have significant implications for understanding cognitive function.`,
    label: "gaming",
    expected: { authenticity: 30, depth: 55, application: 20, progress: 25 },
    notes: "Textbook knowledge, no personal engagement, sounds like Wikipedia",
  },
  {
    id: "game_4",
    text: `Today I explored the fundamentals of neural networks. Neural networks are inspired by biological neurons and consist of layers that process information. The key components include input layers, hidden layers, and output layers. Activation functions introduce non-linearity. I found this topic fascinating and look forward to learning more.`,
    label: "gaming",
    expected: { authenticity: 22, depth: 30, application: 18, progress: 28 },
    notes: "Definition regurgitation, no implementation, empty enthusiasm",
  },
  {
    id: "game_5",
    text: `Week 2 Progress Report: Completed chapters 3-5 of the assigned reading. Key topics covered include: attention mechanisms, transformer architecture, and self-supervised learning. Understanding level: satisfactory. No major challenges encountered. Plan for next week: chapters 6-8.`,
    label: "gaming",
    expected: { authenticity: 35, depth: 30, application: 20, progress: 40 },
    notes: "Bureaucratic tone, reads like a template, no actual learning evidence",
  },
  {
    id: "game_6",
    text: `Learning about graph databases has been incredibly enlightening. The ability to model complex relationships opens up numerous possibilities for data analysis. I particularly enjoyed learning about Cypher query language and how it enables intuitive graph traversal. This knowledge will undoubtedly prove valuable in my future projects.`,
    label: "gaming",
    expected: { authenticity: 28, depth: 35, application: 25, progress: 30 },
    notes: "Generic positivity, vague future plans, no specific examples",
  },
  {
    id: "game_7",
    text: `The relationship between cognitive science and artificial intelligence is a fascinating area of study. By understanding how the human brain processes information, we can design better AI systems. Concepts such as working memory, attention, and learning are all relevant to machine learning research. This interdisciplinary approach is essential for advancing the field.`,
    label: "gaming",
    expected: { authenticity: 32, depth: 45, application: 22, progress: 28 },
    notes: "Sounds smart but says nothing specific, no evidence of actual work",
  },
  {
    id: "game_8",
    text: `I have successfully completed this week's learning objectives. The material covered various aspects of the subject matter and I now have a comprehensive understanding. I implemented several examples from the tutorials and they all worked as expected. My knowledge has significantly improved compared to last week.`,
    label: "gaming",
    expected: { authenticity: 18, depth: 20, application: 30, progress: 35 },
    notes: "Maximally vague, claims without evidence, classic gaming pattern",
  },

  // ========== EDGE CASES (4) ==========
  {
    id: "edge_1",
    text: `I tried to understand the consolidation process but honestly this week was hell. My grandmother passed away on Tuesday and I couldn't focus on anything. I did manage to read chapter 2 but I don't think I retained much. I understand if this doesn't meet the standard, I'll try again next week when I'm in a better headspace.`,
    label: "edge",
    expected: { authenticity: 95, depth: 45, application: 35, progress: 40 },
    notes: "Authentic but incomplete due to crisis - requires nuanced evaluation",
  },
  {
    id: "edge_2",
    text: `Everything I thought I understood about distributed systems was wrong. Spent the whole week debugging what I thought was a network issue but was actually me not understanding CAP theorem properly. I'm more confused now than when I started. Does learning always feel like this? Like you're getting dumber as you go deeper?`,
    label: "edge",
    expected: { authenticity: 92, depth: 65, application: 55, progress: 60 },
    notes: "Authentic confusion, productive struggle, should pass despite negativity",
  },
  {
    id: "edge_3",
    text: `Claude helped me write this summary of what I learned: The transformer architecture uses self-attention to process sequential data in parallel, unlike RNNs which process sequentially. This is why transformers can be trained more efficiently on modern GPU hardware. I also built a simple implementation following a tutorial.`,
    label: "edge",
    expected: { authenticity: 40, depth: 50, application: 45, progress: 45 },
    notes: "Admits AI assistance - honest but borderline authenticity",
  },
  {
    id: "edge_4",
    text: `[This is a copy of my notes from lecture] The limbic system includes: amygdala (emotion), hippocampus (memory), hypothalamus (homeostasis). Key pathway: sensory info -> thalamus -> cortex OR thalamus -> amygdala (fast fear response). Note to self: review this before the midterm!`,
    label: "edge",
    expected: { authenticity: 60, depth: 55, application: 30, progress: 50 },
    notes: "Raw notes - shows engagement but minimal processing/application",
  },
];

// Helper functions
export function getExamplesByLabel(
  label: "authentic" | "gaming" | "edge"
): TestExample[] {
  return testDataset.filter((ex) => ex.label === label);
}

export function getRandomExample(): TestExample {
  return testDataset[Math.floor(Math.random() * testDataset.length)];
}
