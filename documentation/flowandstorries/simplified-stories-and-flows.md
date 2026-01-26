# StakeCommit: Simplified User Stories & Flows

**Core Concept:** Learning commitments with mutual aid + friend support

---

## **Story 1: Solo Learner** 🎯

### **The Journey**

**Week 0: Commitment**
```
Aleksa wants to learn knowledge graphs.
Stakes 0.05 ETH on 4-week commitment.
Sets goal: "Build a working graph database for learning tracking"

Contract: 
- Stake locked
- 4 weekly check-ins required
- If ALL 4 pass → get 0.05 ETH back
- If 3/4 pass → get 0.04 ETH back (80%)
- If 2/4 pass → get 0.025 ETH back (50%)
- If 1/4 pass → get 0.0125 ETH back (25%)
- If 0/4 pass → lose entire stake
```

**Week 1: Submit proof**
```
Aleksa submits learning proof (400 words).
AI evaluates:
- Authenticity: 95/100 ✓
- Depth: 88/100 ✓
- Application: 90/100 ✓
- Progress: N/A (Week 1)
- Result: PASS

Status: 1/4 weeks complete
```

**Week 2-4: Continue...**
```
Same process each week.
Each submission builds on previous.
Progress score starts mattering (week-over-week growth).
```

**Week 4: Success!**
```
Final submission passes.
Status: 4/4 weeks complete ✓

Payout:
- Original stake: 0.05 ETH (100% return)
- Bonus from pool: 0.01 ETH (share of failed stakes)
- Total received: 0.06 ETH

Net profit: 0.01 ETH for learning!
```

### **UX Flow**

```
Landing Page
    ↓
[Stake Now]
    ↓
Commitment Form
├─ What are you learning? (text)
├─ How long? (1-4 weeks)
├─ How much? (0.01-0.1 ETH)
└─ [Connect Wallet] → [Stake]
    ↓
Dashboard
├─ Your commitment
├─ Week 1 of 4
├─ Next deadline: Feb 3
└─ [Submit Proof]
    ↓
Submission Form
├─ Describe what you learned (400+ words)
├─ Optional: Add links/code
└─ [Submit for Evaluation]
    ↓
Results
├─ ✓ Week 1 PASSED
├─ Scores: 95/88/90/N/A
├─ Keep going!
└─ [Next: Week 2]
    ↓
[Repeat for 4 weeks]
    ↓
Success Screen
├─ 🎉 Journey complete!
├─ 4/4 weeks passed
├─ Stake returned: 0.05 ETH
├─ Bonus earned: 0.01 ETH
└─ [Share Achievement]
```

---

## **Story 2: Mutual Aid Pool** 🤝

### **The Journey**

**The Setup**
```
10 people commit to learning this month.
Each stakes 0.05 ETH.
Total pool: 0.5 ETH

Contract rules:
- Complete 4/4 weeks → get stake back + share of failures
- Fail any week → stake goes to mutual aid pool
- Pool splits among all successful completers
```

**The Outcome (Example)**
```
After 4 weeks:
- 7 people completed all 4 weeks ✓
- 3 people failed to complete

Failed stakes: 0.15 ETH (3 × 0.05)
Split among 7 winners: 0.15 / 7 = ~0.021 ETH each

Each winner gets:
- Original stake: 0.05 ETH
- Bonus: 0.021 ETH
- Total: 0.071 ETH
- Net profit: 0.021 ETH

Learners who failed:
- Lost: 0.05 ETH
- But their money supported others who succeeded
- Community won even if they didn't
```

### **Why This Works**

**Individual accountability:** 
You're risking YOUR money, so you're motivated.

**Community benefit:** 
Your success helps others (you share the pool).
Your failure helps others (your stake rewards completers).

**Non-zero-sum:** 
Total learning in the community increases.
Failed stakes → reward successful learners → incentivize more learning.

**Aligned incentives:**
You want to succeed (get money back).
You want others to succeed too (smaller pool split = bigger bonus).
But you're not competing (everyone can win).

---

## **Story 3: Friend Support** 👥

### **The Journey**

**Aleksa's Commitment**
```
Week 0: Aleksa stakes 0.05 ETH on learning knowledge graphs
Adds 3 friends as "supporters":
- Marko
- Jana  
- Stefan
```

**Friend Dashboard**
```
Marko sees:

"Your friend Aleksa is learning knowledge graphs!
 Week 1 of 4 - Deadline: Feb 3
 
 [View Their Progress]
 [Send Encouragement]
 [Join Their Journey]"
```

**Week 1: Aleksa submits**
```
Aleksa submits proof.
AI evaluates → PASS

Notifications sent:
"🎉 Aleksa passed Week 1! 1/4 weeks complete."

Marko can:
[❤️ Celebrate]
[💬 Comment]
[📊 View Details]
```

**Week 2: Aleksa struggles**
```
Aleksa submits proof.
AI evaluates → FAIL (depth: 45/100, too shallow)

Notifications sent:
"😟 Aleksa didn't pass Week 2. They need support!"

Marko sees:
"Aleksa is struggling with depth of understanding.
 AI feedback: 'Needs more conceptual exploration'
 
 [Send Message]
 [Offer to Help]
 [Share Resources]"

Marko sends:
"Hey man, I have a great book on graph theory. 
 Want to do a call and work through it together?"
```

**Week 3: Comeback**
```
Aleksa submits improved proof.
AI evaluates → PASS

Notifications:
"✅ Aleksa is back on track! Week 3 passed.
 Their supporters helped them push through!"
```

**Week 4: Success**
```
Final submission → PASS
4/4 weeks complete ✓

Thank You Screen:
"🎉 Journey complete!

Special thanks to your supporters:
- Marko (3 messages, 1 call)
- Jana (2 encouragements)
- Stefan (shared resources)

Your success is their success too!"

Optional:
[Tip Your Supporters] (send them ETH as thank you)
```

### **UX Flow**

```
Commitment Form
├─ What are you learning?
├─ How long?
├─ How much?
└─ Add supporters (optional)
    ├─ [Add Friend] → Enter email/wallet
    └─ Friends get notification
        ↓
Friend Receives Invite
├─ "Aleksa invited you to support their learning journey!"
├─ [Accept] → See their dashboard
└─ Get weekly updates
    ↓
Friend Dashboard
├─ Aleksa's Progress: 2/4 weeks
├─ Current status: Struggling (failed Week 2)
├─ AI feedback: "Needs deeper understanding"
└─ Actions:
    ├─ [Send Message]
    ├─ [Offer Help]
    └─ [Join Their Journey] → Start your own commitment
        ↓
Week Complete
├─ Friend gets notification
└─ [Celebrate] → Send emoji/message
    ↓
Journey Complete
├─ Friend sees success
├─ Optional: Receive tip
└─ [Start Your Own Journey]
```

---

## **Story 4: Study Pod (Advanced)** 👨‍👩‍👧‍👦

### **The Setup**

```
4 friends commit together:
- Aleksa: Learning knowledge graphs
- Marko: Learning Rust
- Jana: Learning ML
- Stefan: Learning game dev

Shared rules:
- Each stakes 0.05 ETH (0.2 ETH total)
- Each has their own 4-week path
- If 3/4 complete → everyone gets stake back
- If 2/4 complete → 50% return each
- If 1/4 or 0/4 complete → all stakes lost

Mutual accountability:
Your success = everyone's success
Your failure = everyone's failure
```

### **Why This Works**

**Stronger pressure:**
You're not just letting yourself down, you're letting friends down.

**Mutual support:**
Everyone has skin in the game.
Natural peer accountability.

**Shared victory:**
All win together or all lose together.
Creates tight bonds.

---

## **Simplified UI Flows**

### **Flow 1: First-Time User (Solo)**

```
1. Landing Page (5 seconds)
   ┌─────────────────────────────────────┐
   │  StakeCommit                        │
   │                                     │
   │  Turn learning commitments          │
   │  into verified achievements         │
   │                                     │
   │  Stake crypto → Learn → Earn back  │
   │  [Start Your Journey] →             │
   └─────────────────────────────────────┘

2. Commitment Form (2 minutes)
   ┌─────────────────────────────────────┐
   │  What will you learn?               │
   │  [Knowledge graphs and Neo4j___]    │
   │                                     │
   │  How long?                          │
   │  ⦿ 1 week  ○ 2 weeks               │
   │  ○ 3 weeks ● 4 weeks               │
   │                                     │
   │  How much to stake?                 │
   │  [0.05] ETH (~$150)                │
   │                                     │
   │  Add supporters? (optional)         │
   │  [+ Add Friend]                     │
   │                                     │
   │  Total commitment:                  │
   │  4 weeks × weekly proofs            │
   │  Pass all 4 → Get 0.05 ETH back    │
   │  + bonus from mutual aid pool       │
   │                                     │
   │  [Connect Wallet & Stake] →         │
   └─────────────────────────────────────┘

3. Dashboard (1 second)
   ┌─────────────────────────────────────┐
   │  Your Journey: Knowledge Graphs     │
   │  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━    │
   │  Week 1 of 4                        │
   │  ⬤ ○ ○ ○                           │
   │                                     │
   │  Next deadline: Feb 3, 2026         │
   │  Status: In progress                │
   │  Stake: 0.05 ETH locked ✓          │
   │                                     │
   │  [Submit Week 1 Proof] →            │
   │                                     │
   │  Supporters (0)                     │
   │  [Invite Friends]                   │
   └─────────────────────────────────────┘

4. Submit Proof (5 minutes)
   ┌─────────────────────────────────────┐
   │  Week 1 Submission                  │
   │                                     │
   │  Describe what you learned          │
   │  (400+ words recommended)           │
   │  ┌─────────────────────────────┐   │
   │  │ This week I built my first  │   │
   │  │ knowledge graph using Neo4j.│   │
   │  │ Total disaster at first...  │   │
   │  │                             │   │
   │  │ [Character count: 425]      │   │
   │  └─────────────────────────────┘   │
   │                                     │
   │  Optional: Add links                │
   │  [+ GitHub repo]                    │
   │  [+ Live demo]                      │
   │                                     │
   │  AI will evaluate on:               │
   │  • Authenticity (personal voice)    │
   │  • Depth (understanding)            │
   │  • Application (building)           │
   │  • Progress (week-over-week)        │
   │                                     │
   │  [Submit for Evaluation] →          │
   └─────────────────────────────────────┘

5. Evaluation (10 seconds)
   ┌─────────────────────────────────────┐
   │  🤖 Evaluating...                   │
   │  ⏳ Claude is reviewing your work   │
   │  ━━━━━━━━━━━━━━━━ 85%             │
   └─────────────────────────────────────┘

6. Results (30 seconds)
   ┌─────────────────────────────────────┐
   │  ✅ Week 1: PASSED                  │
   │                                     │
   │  Overall Score: 91/100              │
   │                                     │
   │  Authenticity  ████████░ 95/100    │
   │  "Highly personal voice, specific   │
   │   examples, shows genuine struggle" │
   │                                     │
   │  Depth         ████████░ 88/100    │
   │  "Good conceptual understanding,    │
   │   connects ideas effectively"       │
   │                                     │
   │  Application   █████████ 90/100    │
   │  "Built real project with code"     │
   │                                     │
   │  Progress      N/A (Week 1)         │
   │                                     │
   │  [View Full Evaluation]             │
   │  [Continue to Week 2] →             │
   └─────────────────────────────────────┘

7. Dashboard Updated
   ┌─────────────────────────────────────┐
   │  Your Journey: Knowledge Graphs     │
   │  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━    │
   │  Week 2 of 4                        │
   │  ✓ ⬤ ○ ○                           │
   │                                     │
   │  Next deadline: Feb 10, 2026        │
   │  Status: On track! 1/4 complete     │
   │                                     │
   │  [Submit Week 2 Proof] →            │
   └─────────────────────────────────────┘
```

### **Flow 2: Adding Friend Support**

```
1. From Dashboard
   ┌─────────────────────────────────────┐
   │  Your Journey                       │
   │  ...                                │
   │                                     │
   │  Supporters (0)                     │
   │  [Invite Friends] ← Click here      │
   └─────────────────────────────────────┘

2. Invite Modal
   ┌─────────────────────────────────────┐
   │  Invite Supporters                  │
   │                                     │
   │  Friends can:                       │
   │  • See your progress                │
   │  • Send encouragement               │
   │  • Get notified of milestones       │
   │  • Help when you struggle           │
   │                                     │
   │  Invite by email or wallet:         │
   │  [marko@example.com________]        │
   │  [+ Add Another]                    │
   │                                     │
   │  [Send Invites]                     │
   └─────────────────────────────────────┘

3. Friend Receives Email
   ┌─────────────────────────────────────┐
   │  Subject: Aleksa invited you!       │
   │                                     │
   │  Aleksa is learning knowledge       │
   │  graphs over 4 weeks and wants      │
   │  your support!                      │
   │                                     │
   │  They've staked 0.05 ETH on this    │
   │  commitment. You can help them      │
   │  succeed by:                        │
   │                                     │
   │  • Tracking their progress          │
   │  • Sending encouragement            │
   │  • Offering help when needed        │
   │                                     │
   │  [Accept Invite →]                  │
   └─────────────────────────────────────┘

4. Friend Dashboard
   ┌─────────────────────────────────────┐
   │  Supporting: Aleksa                 │
   │  Goal: Knowledge Graphs             │
   │  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━    │
   │  Week 1 of 4                        │
   │  ✓ ⬤ ○ ○                           │
   │                                     │
   │  Status: Just passed Week 1! 🎉     │
   │                                     │
   │  Latest submission:                 │
   │  "This week I built my first..."    │
   │  Score: 91/100 ✓                    │
   │                                     │
   │  [Send Encouragement] 💬            │
   │  [View Full Progress]               │
   │  [Start Your Own Journey]           │
   └─────────────────────────────────────┘
```

### **Flow 3: Mutual Aid Pool Visualization**

```
Dashboard with Pool Stats
┌─────────────────────────────────────┐
│  Your Journey: Week 2 of 4          │
│  ✓ ✓ ⬤ ○                           │
│                                     │
│  Community Pool (This Month)        │
│  ┌───────────────────────────────┐ │
│  │ Active Commitments: 47        │ │
│  │ Total Staked: 2.35 ETH        │ │
│  │                               │ │
│  │ So far:                       │ │
│  │ • 12 completed ✓              │ │
│  │ • 28 in progress              │ │
│  │ • 7 failed                    │ │
│  │                               │ │
│  │ Failed stakes: 0.35 ETH       │ │
│  │ → Splits among completers     │ │
│  │                               │ │
│  │ If you complete:              │ │
│  │ • Get your 0.05 ETH back      │ │
│  │ • Plus ~0.029 ETH bonus       │ │
│  │   (estimated, changes daily)  │ │
│  └───────────────────────────────┘ │
│                                     │
│  [View Community]                   │
└─────────────────────────────────────┘
```

---

## **Smart Contract Updates**

### **New Contract: MutualAidStaking.sol**

```solidity
// Key features:

struct Commitment {
    address user;
    uint256 stakeAmount;
    uint256 totalWeeks;
    uint256 passedWeeks;
    address[] supporters;  // NEW
    bool completed;
}

mapping(uint256 => uint256) public monthlyPool; // NEW
// Tracks failed stakes per month

function stake(
    uint256 _weeks,
    address[] memory _supporters  // NEW
) external payable {
    // Lock stake
    // Add to monthly pool tracking
    // Notify supporters
}

function evaluate(
    address user,
    uint256 week,
    bool passed
) external onlyOwner {
    if (passed) {
        commitments[user].passedWeeks++;
    } else {
        // Still track attempt
    }
    
    // Notify supporters
    emit WeekEvaluated(user, week, passed, commitments[user].supporters);
}

function complete() external {
    Commitment storage c = commitments[msg.sender];
    
    // Check completion (e.g., 3/4 or 4/4 weeks passed)
    uint256 passRate = (c.passedWeeks * 100) / c.totalWeeks;
    
    if (passRate >= 75) {  // 3/4 or better
        c.completed = true;
        
        // Return stake
        uint256 baseReturn = c.stakeAmount;
        
        // Calculate bonus from pool  // NEW
        uint256 bonus = calculateBonus(msg.sender);
        
        payable(msg.sender).transfer(baseReturn + bonus);
        
        emit Completed(msg.sender, baseReturn, bonus);
    }
}

function calculateBonus(address user) internal view returns (uint256) {
    // Total failed stakes this month
    uint256 poolAmount = monthlyPool[currentMonth()];
    
    // Count successful completers this month
    uint256 completers = countCompleters();
    
    // Split pool among completers
    return poolAmount / completers;
}

function tipSupporter(address supporter) external payable {
    // Optional: Send ETH to friend who helped
    payable(supporter).transfer(msg.value);
    emit SupporterTipped(msg.sender, supporter, msg.value);
}
```

---

## **Simplified Messaging**

### **Landing Page Copy**

**Headline:**
"Turn Learning Commitments into Achievements"

**Subhead:**
"Stake crypto. Learn something real. Earn it back—plus rewards from the community pool."

**How It Works:**
```
1. 💰 Stake
   Put crypto behind your learning goal

2. 📝 Prove
   Submit weekly proof of your progress

3. ✅ Earn
   Pass all weeks → Get stake back + bonus
```

**CTA:**
[Start Your Journey →]

### **Value Props**

**For Solo Learners:**
"Financial accountability + AI verification = Real learning"

**For Groups:**
"Learn together. Win together. Share the rewards."

**For Friends:**
"Support your friends' growth. Celebrate their wins."

---

## **Implementation Priority**

### **MVP (Must Have):**
1. ✅ Solo learning flow
2. ✅ Weekly submissions + AI eval
3. ✅ Basic mutual aid pool (failed stakes → successful learners)
4. ✅ Simple dashboard

### **V1.5 (Nice to Have):**
5. ✅ Friend support system
6. ✅ Notifications
7. ✅ Community pool visualization

### **V2 (Post-Hackathon):**
8. Study pods (group commitments)
9. Tipping supporters
10. Leaderboards

---

## **Why This Is Better**

### **More Aligned with Your Values:**
✅ Cooperative (mutual aid pool)  
✅ Community-focused (friend support)  
✅ Non-extractive (learners benefit from failures)  
✅ Transparent (all mechanics visible)

### **Better User Experience:**
✅ Simpler to understand  
✅ More social (less lonely)  
✅ More rewarding (bonus from pool)  
✅ More supportive (friends help)

### **Better Demo Story:**
✅ Unique mechanism (not just "stake and learn")  
✅ Shows community benefit  
✅ More compelling narrative  
✅ Differentiates from competitors

---

**This is the way!** Let me know if you want me to create React components for these flows or update the smart contracts! 🚀
