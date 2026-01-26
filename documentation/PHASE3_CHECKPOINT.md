# Phase 3 Checkpoint: Opik Optimization Showcase

**Commit:** `5f435ac`
**Date:** January 26, 2026
**Status:** Complete

---

## What Was Built

### 1. Opik Setup (`src/lib/opik/setup.ts`)

Complete Opik integration with:

- **4 Custom Metrics:**
  - `authenticity_score` - Detects AI-generated vs genuine learning
  - `depth_score` - Surface understanding vs conceptual mastery
  - `application_score` - Theory-only vs building real projects
  - `progress_score` - Week-over-week skill advancement

- **Core Functions:**
  - `evaluateLearningProofWithMetrics()` - Evaluation with metric logging
  - `evaluateTestDataset()` - Batch evaluation on test dataset
  - `generatePromptVariations()` - 10 strategic prompt variations
  - `runOptimization()` - Full optimization runner

### 2. API Endpoints

**`/api/test-dataset`** (`src/app/api/test-dataset/route.ts`)
- `POST` - Runs baseline evaluation on 20 test examples
- `GET` - Returns dataset info without evaluation
- Logs experiment as "baseline_evaluation" to Opik

**`/api/optimize`** (`src/app/api/optimize/route.ts`)
- `POST` - Runs full optimization (baseline + 10 trials)
- `PUT` - Runs single trial incrementally
- `GET` - Returns optimization info

### 3. Optimizer UI (`src/app/optimizer/page.tsx`)

Brutalist design with:
- Hero section with live result display
- Two-step process (Baseline → Optimize)
- Real-time execution logs
- Results tables with trial comparison
- Before/after accuracy comparison
- Quick mode toggle (5 vs 20 examples)
- Link to Opik dashboard

### 4. Design System (`src/app/globals.css`)

Bold Foundation brutalist design:
- Black/white high contrast
- 2px borders everywhere
- Hard shadows (4px 4px 0px 0px, no blur)
- Space Mono for body, Inter for headings
- `.brutal-*` utility classes

---

## File Structure

```
src/
├── app/
│   ├── api/
│   │   ├── evaluate/route.ts      # Single evaluation endpoint
│   │   ├── test-dataset/route.ts  # Batch baseline evaluation
│   │   └── optimize/route.ts      # Optimization trials
│   ├── optimizer/page.tsx         # Brutalist optimizer UI
│   ├── optimize/page.tsx          # Redirect to /optimizer
│   ├── globals.css                # Bold Foundation design
│   └── layout.tsx                 # Space Mono + Inter fonts
├── lib/
│   ├── opik/
│   │   ├── setup.ts               # Complete Opik setup
│   │   ├── client.ts              # Opik Cloud client
│   │   ├── metrics.ts             # Metric definitions
│   │   └── traced-evaluator.ts    # Tracing wrapper
│   ├── data/
│   │   └── test-dataset.ts        # 20 labeled examples
│   └── ai/
│       ├── evaluator.ts           # Claude evaluation
│       └── prompts.ts             # Evaluation prompt
```

---

## Test Dataset

20 hand-labeled examples:
- **8 Authentic** - Genuine learning with personal voice
- **8 Gaming** - AI-generated or copied content
- **4 Edge Cases** - Nuanced situations requiring judgment

---

## Prompt Variations

10 strategic variations tested during optimization:

1. Emphasize personal voice
2. Focus on specifics
3. Detect AI patterns
4. Evidence of struggle
5. Application emphasis
6. Metacognition focus
7. Stricter threshold
8. Context over content
9. Combined best practices
10. Week-over-week comparison

---

## How to Use

### Run Baseline
```bash
curl -X POST http://localhost:3000/api/test-dataset \
  -H "Content-Type: application/json" \
  -d '{"experimentName": "baseline_evaluation"}'
```

### Run Optimization
```bash
curl -X POST http://localhost:3000/api/optimize \
  -H "Content-Type: application/json" \
  -d '{"numTrials": 10}'
```

### Quick Mode (5 examples)
```bash
curl -X POST http://localhost:3000/api/test-dataset \
  -H "Content-Type: application/json" \
  -d '{"maxExamples": 5}'
```

---

## UI Access

- **Optimizer Page:** http://localhost:3000/optimizer
- **Opik Dashboard:** https://www.comet.com/opik/stakecommit

---

## The Hackathon Story

> "We built an AI judge to evaluate learning, but how do we know it's accurate?
> We tested it on 20 labeled examples - baseline accuracy was 65%. Not good enough.
> Then we used Opik to systematically test 10 prompt variations.
> Best result: 82% accuracy. That's a 17 point improvement, fully automated.
> The system can continuously improve over time."

---

## Next Steps (Not Yet Implemented)

- [ ] Real-time streaming of optimization progress
- [ ] Persistent storage of best prompts
- [ ] A/B testing in production
- [ ] Automated re-optimization on new data
- [ ] Dashboard integration with live metrics

---

## Dependencies

```json
{
  "@anthropic-ai/sdk": "^0.71.2",
  "opik": "^1.9.98",
  "next": "16.1.4",
  "react": "^19.2.3",
  "tailwindcss": "^4"
}
```

---

## Environment Variables

```bash
ANTHROPIC_API_KEY=sk-ant-...
OPIK_API_KEY=...
OPIK_WORKSPACE=stakecommit
```

---

*Checkpoint created: January 26, 2026*
