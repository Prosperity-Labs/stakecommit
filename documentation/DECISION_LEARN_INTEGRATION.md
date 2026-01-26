# DECISION FILE - Read This First

## User Decision Point

**Question**: Should we integrate the L.E.A.R.N framework for the hackathon?

**Options Available**: See LEARNSTAKE_LEARN_ADDON.md for full details

---

## Quick Decision Guide

### Option B: Mini Demo (2 hours) - RECOMMENDED ✅

**What Claude Code Should Build:**

1. **Create exactly 2 new files:**
   ```
   lib/learning/example-paths.ts    (Rust learning path data)
   app/path/page.tsx                (Display the path)
   ```

2. **Add to Phase 1, Hour 7-8** in the build sequence

3. **Time budget:** 2 hours maximum

4. **Success criteria:**
   - Can navigate to /path
   - See 4-week Rust learning journey
   - Each week shows deliverable + evaluation focus
   - Has "proof of concept" disclaimer

**Acceptance Test:**
```bash
# After building
npm run dev
# Navigate to http://localhost:3000/path
# Should see: 4-week Rust path with belt progression
```

---

### Option C: Pitch Only (0 hours) - SAFEST ✅

**What Claude Code Should Build:**
- Nothing new for core app
- Just update README with roadmap section
- Add 20 seconds to demo video script

**Time budget:** 0 hours

---

### Option A: Full Build (8-10 hours) - NOT RECOMMENDED ❌

**Don't choose this unless:**
- Core Opik integration finished early
- You have 8+ hours of buffer time
- You're willing to risk incomplete hackathon submission

---

## Implementation Branches

### IF OPTION B SELECTED:

**Phase 1 Addition (Hour 7-8):**
```typescript
// 1. Create lib/learning/example-paths.ts
export const KNOWLEDGE_GRAPHS_NEUROSCIENCE_PATH = {
  topic: "Knowledge Graphs + Cognitive Neuroscience",
  subtitle: "Understanding how learning works, computationally and biologically",
  duration_weeks: 4,
  personal_motivation: "I'm building AI systems that help people learn...",
  weeks: [
    {
      week: 1,
      belt: "White Belt",
      framework_step: "L - Layout the Levels",
      title: "How Knowledge Actually Works",
      deliverable: "Compare brain memory encoding vs graph databases...",
      evaluation_focus: ["depth", "authenticity"]
    },
    // ... 3 more weeks (see LEARN_ADDON for full data)
  ]
};

// 2. Create app/path/page.tsx
// Simple component to display Aleksa's actual learning path
// Shows personal motivation, weekly deliverables, success criteria
```

**README Addition:**
```markdown
## 🗺️ Vision: Guided Learning

[View Live: Aleksa's Knowledge Graphs + Neuroscience Journey](/path)

LearnStake founder is dogfooding his own product.
Post-hackathon: AI-generated paths for any topic.
```

**Demo Video Addition:**
- Show /path for 30 seconds
- Say: "This shows our vision - guided learning + verification"

---

### IF OPTION C SELECTED:

**README Addition Only:**
```markdown
## 🗺️ Roadmap

### Phase 1 (This Hackathon)
- ✅ AI evaluation
- ✅ Opik optimization

### Phase 2 (Post-Hackathon)  
- 🔜 AI-powered learning paths
- 🔜 L.E.A.R.N framework integration
```

**Demo Video Addition:**
- Mention vision in 20 seconds
- No demo needed

---

## File Structure Changes

### Option B File Tree:
```
learnstake/
├── lib/
│   ├── learning/              # NEW
│   │   └── example-paths.ts   # NEW
│   ├── ai/
│   ├── opik/
│   └── chain/
├── app/
│   ├── path/                  # NEW
│   │   └── page.tsx           # NEW
│   ├── api/
│   └── ...
```

### Option C File Tree:
```
No changes to file structure
Just documentation updates
```

---

## Risk Assessment

| Metric | Option B | Option C |
|--------|----------|----------|
| Hours Added | 2h | 0h |
| Risk to Core | Low | None |
| Demo Impact | Medium-High | Low |
| Grant Value | High | Medium |

---

## When to Build Each Option

### Build Option B IF:
- ✅ Phase 1 (core eval) completed successfully
- ✅ You have 2 hours spare in schedule
- ✅ Want to show product vision
- ✅ Timeline feels comfortable

### Build Option C IF:
- ✅ Behind on core features
- ✅ Want zero risk
- ✅ Prefer polished core over added features
- ✅ Timeline feels tight

---

## Default Recommendation

**If unsure, choose Option B** because:
- Only 2 hours investment
- High return on differentiation
- Easy to cut if running late
- Shows strategic thinking

**Build it AFTER core works:**
1. Finish Phase 1 (eval + Opik)
2. CHECKPOINT: Does evaluation work?
3. IF YES → Build Option B
4. IF NO → Skip to Option C, fix core

---

## Implementation Checklist

### For Option B:

**Before Starting:**
- [ ] Core evaluation working
- [ ] Opik traces visible
- [ ] Have 2+ hours remaining

**Build Steps:**
- [ ] Create example-paths.ts (30 min)
- [ ] Create path page component (45 min)
- [ ] Add navigation link (15 min)
- [ ] Test the flow (30 min)

**After Building:**
- [ ] Navigate to /path works
- [ ] Looks reasonable (doesn't need to be fancy)
- [ ] Can explain in demo video

### For Option C:

**Build Steps:**
- [ ] Update README with roadmap (15 min)
- [ ] Update demo script (5 min)
- [ ] Done ✅

---

## Code to Copy (Option B Only)

### Full example-paths.ts:
See `LEARNSTAKE_LEARN_ADDON.md` Section "Option B" for complete code.

### Full page.tsx:
See `LEARNSTAKE_LEARN_ADDON.md` Section "Option B" for complete code.

Just copy-paste these files if building Option B.

---

## Final Check

Before Claude Code starts any L.E.A.R.N integration work:

1. **Is core evaluation working?** YES / NO
2. **Are Opik traces showing?** YES / NO  
3. **Do we have 2+ hours spare?** YES / NO

**If all YES → Build Option B**
**If any NO → Use Option C**

Simple as that.

---

## User, Tell Claude Code:

"Build Option B" → Claude Code creates 2 files + updates docs
"Build Option C" → Claude Code updates docs only
"Skip it" → Claude Code ignores this entirely

**Default if not specified: Option C (safe choice)**
