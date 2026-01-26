# Adding Cooperative Features: Implementation Guide

**Goal:** Transform StakeCommit from solo accountability to cooperative learning with mutual aid + friend support

---

## **What to Tell Claude Code**

```
Phase 2 Update: Cooperative Mechanics

I want to add cooperative features to StakeCommit:

1. MUTUAL AID POOL
   - Failed stakes → distributed to successful learners
   - Everyone who completes gets: stake back + bonus from pool
   - Creates community benefit from individual accountability

2. FRIEND SUPPORT
   - Users can invite friends as "supporters"
   - Supporters see progress, can send encouragement
   - Get notified when friend struggles or succeeds

3. SIMPLIFIED UX
   - Clearer flows (see simplified-stories-and-flows.md)
   - Better dashboard showing pool stats
   - Social features (celebrate wins, offer help)

Files to reference:
- simplified-stories-and-flows.md (user stories & flows)
- StakeCommitMutualAid.sol (updated smart contract)

Priority:
1. Mutual aid pool mechanics (smart contract)
2. Dashboard showing pool stats
3. Friend support system (if time permits)

Let's build the cooperative version!
```

---

## **Feature Breakdown**

### **Feature 1: Mutual Aid Pool** ⭐⭐⭐

**What it does:**
- Tracks all commitments in a given month
- Failed stakes → monthly pool
- Successful completers split the pool

**Smart Contract Changes:**
```solidity
// Track monthly pool
mapping(uint256 => uint256) public monthlyPoolFunds;
mapping(uint256 => uint256) public monthlyCompleters;

// On failure
function completeAndWithdraw() {
    if (passRate < 75) {
        // Add to pool
        monthlyPoolFunds[currentMonth] += stakeAmount;
    } else {
        // Get stake + bonus
        uint256 bonus = poolFunds / completers;
        transfer(stakeAmount + bonus);
    }
}
```

**UI Changes:**
```typescript
// Dashboard component showing pool stats
<PoolStats>
  <Stat label="Active Learners" value={47} />
  <Stat label="Total Staked" value="2.35 ETH" />
  <Stat label="Pool Funds" value="0.35 ETH" />
  <Stat label="Your Estimated Bonus" value="0.029 ETH" />
</PoolStats>
```

**Time:** 3 hours
**Priority:** HIGH (core differentiator)

---

### **Feature 2: Friend Support System** ⭐⭐

**What it does:**
- Users add supporters during commitment
- Supporters get dashboard showing friend's progress
- Notifications when friend passes/fails weeks

**Database Changes:**
```typescript
// Add to Commitment model
{
  supporters: string[],  // Wallet addresses or emails
  // ... rest
}

// New: SupportRelationship model
{
  learner: string,
  supporter: string,
  createdAt: Date,
  messagesCount: number
}
```

**Smart Contract Changes:**
```solidity
// Already in StakeCommitMutualAid.sol:
struct Commitment {
    address[] supporters;  // Added
}

function addSupporter(address supporter) external {
    commitments[msg.sender].supporters.push(supporter);
}

event WeekEvaluated(
    address indexed user,
    uint256 week,
    bool passed,
    address[] supporters  // Notify supporters
);
```

**UI Changes:**
```typescript
// 1. Commitment form: Add supporters
<SupporterInput>
  <Input placeholder="Email or wallet address" />
  <Button>Add Supporter</Button>
</SupporterInput>

// 2. Dashboard: Show supporters
<SupportersList>
  {supporters.map(s => (
    <Supporter key={s.address}>
      {s.name} • {s.messagesCount} messages
    </Supporter>
  ))}
</SupportersList>

// 3. Friend dashboard: Show learner progress
<FriendProgress>
  <Header>Supporting: {learner.name}</Header>
  <Progress weeks={[true, true, false, false]} />
  <Status>Week 2 failed - they need help!</Status>
  <Actions>
    <Button>Send Message</Button>
    <Button>View Submission</Button>
  </Actions>
</FriendProgress>
```

**Notifications:**
```typescript
// When week evaluated
if (passed) {
  notifySupporters("🎉 Passed Week 2!");
} else {
  notifySupporters("😟 Struggling on Week 2");
}

// Email or push notification
```

**Time:** 4 hours
**Priority:** MEDIUM (nice to have, post-hackathon)

---

### **Feature 3: Simplified Dashboard** ⭐⭐⭐

**What it does:**
- Clear progress visualization
- Pool stats prominently displayed
- Simplified actions (Submit Proof, View Results)

**Design:**
```typescript
<Dashboard>
  {/* Hero Section */}
  <Hero>
    <Title>Your Journey: {goal}</Title>
    <Progress>
      <WeekBubble passed />  {/* Week 1 ✓ */}
      <WeekBubble passed />  {/* Week 2 ✓ */}
      <WeekBubble active />  {/* Week 3 → */}
      <WeekBubble />         {/* Week 4 */}
    </Progress>
    <NextDeadline>Feb 17, 2026</NextDeadline>
    <BigButton>Submit Week 3 Proof</BigButton>
  </Hero>

  {/* Stats Grid */}
  <StatsGrid>
    <StatCard>
      <Label>Your Stake</Label>
      <Value>0.05 ETH</Value>
      <Status>Locked ✓</Status>
    </StatCard>
    
    <StatCard highlight>
      <Label>Estimated Bonus</Label>
      <Value>0.029 ETH</Value>
      <Sublabel>From community pool</Sublabel>
    </StatCard>
    
    <StatCard>
      <Label>Supporters</Label>
      <Value>3 friends</Value>
      <Action>View</Action>
    </StatCard>
  </StatsGrid>

  {/* Community Pool */}
  <PoolCard>
    <Header>Community Pool (January)</Header>
    <Grid>
      <Stat label="Active" value="47 learners" />
      <Stat label="Completed" value="12 ✓" />
      <Stat label="Failed" value="7" />
      <Stat label="Pool" value="0.35 ETH" />
    </Grid>
    <Explainer>
      Failed stakes split among all who complete.
      Complete yours → earn bonus!
    </Explainer>
  </PoolCard>

  {/* Recent Activity */}
  <ActivityFeed>
    <Activity type="pass">
      Week 2 passed! Score: 89/100
    </Activity>
    <Activity type="support">
      Marko sent encouragement
    </Activity>
  </ActivityFeed>
</Dashboard>
```

**Time:** 2 hours
**Priority:** HIGH (judges see this!)

---

### **Feature 4: Submission UX Improvements** ⭐⭐

**What it does:**
- Better submission form
- Clear evaluation criteria
- Real-time character count
- Examples of good submissions

**Design:**
```typescript
<SubmissionForm>
  <Header>Week 3 Submission</Header>
  
  <Tips>
    <Tip>
      ✍️ Write in your own voice (400+ words)
    </Tip>
    <Tip>
      🔍 Show what you learned, not what you read
    </Tip>
    <Tip>
      🛠️ Include what you built or tried
    </Tip>
  </Tips>

  <Textarea
    placeholder="This week I..."
    minLength={400}
    onChange={handleChange}
  />
  
  <CharCount>
    {charCount}/400 characters
    {charCount < 400 && " (minimum 400)"}
  </CharCount>

  <OptionalLinks>
    <Input placeholder="GitHub repo (optional)" />
    <Input placeholder="Live demo (optional)" />
  </OptionalLinks>

  <EvalCriteria>
    <Criterion>
      <Icon>✓</Icon>
      <Label>Authenticity</Label>
      <Description>Personal voice, not AI-generated</Description>
    </Criterion>
    <Criterion>
      <Icon>📊</Icon>
      <Label>Depth</Label>
      <Description>Understanding, not memorization</Description>
    </Criterion>
    <Criterion>
      <Icon>🛠️</Icon>
      <Label>Application</Label>
      <Description>Building, not just reading</Description>
    </Criterion>
    <Criterion>
      <Icon>📈</Icon>
      <Label>Progress</Label>
      <Description>Growth since last week</Description>
    </Criterion>
  </EvalCriteria>

  <SubmitButton disabled={charCount < 400}>
    Submit for Evaluation
  </SubmitButton>
</SubmissionForm>
```

**Time:** 1.5 hours
**Priority:** HIGH (user experience)

---

## **Implementation Timeline**

### **If You Have 6 Hours for Phase 2:**

**Hour 1-3: Smart Contract + Mutual Aid**
- Deploy StakeCommitMutualAid.sol
- Test pool mechanics
- Integrate with frontend

**Hour 4-5: Dashboard + Pool Stats**
- Simplified dashboard design
- Pool stats display
- Progress visualization

**Hour 6: Submission UX**
- Better submission form
- Evaluation criteria display
- Character count

**Skip for now:** Friend support (add post-hackathon)

---

### **If You Have 10 Hours for Phase 2:**

**Hour 1-3:** Smart contract + mutual aid  
**Hour 4-5:** Dashboard + pool stats  
**Hour 6:** Submission UX  
**Hour 7-10:** Friend support system

---

## **Quick Wins** ⚡

**30-minute improvements:**

1. **Pool Stats Widget** (30 min)
```typescript
// Just show the numbers
<div className="pool-stats">
  <h3>Community Pool</h3>
  <p>Total Staked: 2.35 ETH</p>
  <p>Your Bonus: ~0.029 ETH</p>
</div>
```

2. **Better Progress Display** (30 min)
```typescript
// Visual week bubbles
<div className="weeks">
  {[1,2,3,4].map(w => (
    <div className={
      w < currentWeek ? "passed" :
      w === currentWeek ? "active" : "upcoming"
    }>
      Week {w}
    </div>
  ))}
</div>
```

3. **Simplified Landing** (30 min)
```typescript
<Hero>
  <h1>Turn Learning Into Achievements</h1>
  <p>Stake crypto → Learn → Earn back + bonus</p>
  <Button>Start Your Journey</Button>
</Hero>
```

---

## **What NOT to Build** ❌

**Skip these for hackathon:**

1. ❌ Complex messaging system
2. ❌ Real-time notifications  
3. ❌ Study pods (4-person groups)
4. ❌ Leaderboards
5. ❌ NFT achievements
6. ❌ AI-generated learning paths

**These are post-hackathon features.**

---

## **Testing Plan**

### **Manual Tests:**

1. **Pool Mechanics:**
```
- Create 3 test commitments
- Have 2 complete (pass 4/4 weeks)
- Have 1 fail (pass 2/4 weeks)
- Verify: 2 successful get bonus
- Verify: 1 failed stake → pool
```

2. **Friend Support:**
```
- Create commitment with supporter
- Verify supporter receives notification
- Submit proof (pass)
- Verify supporter gets success notification
- Submit proof (fail)
- Verify supporter gets help notification
```

3. **Dashboard:**
```
- Verify pool stats display correctly
- Verify progress visualization accurate
- Verify all buttons work
- Test mobile responsive
```

---

## **Demo Script Updates**

### **New Hook:**

"Most learning platforms are extractive - they take your money and hope you fail so you pay again. 

StakeCommit is different. When someone fails, their stake goes to a community pool that's split among everyone who succeeds. 

This means the community wins when individuals win. Your success literally rewards other learners. Failed stakes fund successful learning.

It's cooperative accountability instead of extractive capitalism."

### **Show in Demo:**

1. **Solo flow:** "Here's me staking on learning knowledge graphs"
2. **Pool stats:** "See this community pool? 0.35 ETH from 7 failed attempts"
3. **My bonus:** "If I complete, I get my 0.05 ETH back PLUS 0.029 ETH bonus"
4. **Math:** "7 people failed, 12 succeeded. Pool splits 12 ways."
5. **Impact:** "Their failure funds my success. Community benefits either way."

---

## **Bottom Line** 🎯

**Priority Order:**

1. ⭐⭐⭐ Mutual aid pool (MUST HAVE)
2. ⭐⭐⭐ Simplified dashboard (MUST HAVE)
3. ⭐⭐ Better submission UX (SHOULD HAVE)
4. ⭐ Friend support (NICE TO HAVE)

**Time Budget:**
- MVP: 6 hours (features 1-3)
- Full: 10 hours (all 4 features)

**What This Achieves:**
✅ More cooperative (aligns with values)  
✅ Better UX (simpler flows)  
✅ More engaging (social features)  
✅ Unique story (mutual aid differentiator)  

**This is the direction!** 🚀
