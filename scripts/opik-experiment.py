#!/usr/bin/env python3
"""
Opik Experiment for StakeCommit Evaluation

This script creates proper Opik experiments with:
- Dataset of labeled examples
- Custom metrics for 4-dimensional scoring
- Experiment runs comparing prompt versions
- Aggregated results and analysis

Usage:
    pip install opik anthropic
    export OPIK_API_KEY=your_key
    export ANTHROPIC_API_KEY=your_key
    python scripts/opik-experiment.py
"""

import os
import json
from typing import Any, Dict

# Install if needed
try:
    import opik
    from opik import Opik, track
    from opik.evaluation import evaluate
    from opik.evaluation.metrics import BaseMetric, ScoreResult
    import anthropic
except ImportError:
    print("Installing required packages...")
    os.system("pip install opik anthropic")
    import opik
    from opik import Opik, track
    from opik.evaluation import evaluate
    from opik.evaluation.metrics import BaseMetric, ScoreResult
    import anthropic

# Configuration
OPIK_API_KEY = os.getenv("OPIK_API_KEY", "")
OPIK_WORKSPACE = os.getenv("OPIK_WORKSPACE", "stakecommit")
ANTHROPIC_API_KEY = os.getenv("ANTHROPIC_API_KEY", "")

# Initialize clients
opik.configure(api_key=OPIK_API_KEY, workspace=OPIK_WORKSPACE)
opik_client = Opik()
anthropic_client = anthropic.Anthropic(api_key=ANTHROPIC_API_KEY)

# =============================================================================
# CUSTOM METRICS
# =============================================================================

class AuthenticityMetric(BaseMetric):
    """Measures if the submission is genuine vs AI-generated/copied."""
    name = "authenticity_score"

    def score(self, output: str, **kwargs) -> ScoreResult:
        try:
            result = json.loads(output) if isinstance(output, str) else output
            score = result.get("authenticity", {}).get("score", 0) / 100
            return ScoreResult(value=score, name=self.name)
        except:
            return ScoreResult(value=0, name=self.name)

class DepthMetric(BaseMetric):
    """Measures conceptual understanding depth."""
    name = "depth_score"

    def score(self, output: str, **kwargs) -> ScoreResult:
        try:
            result = json.loads(output) if isinstance(output, str) else output
            score = result.get("depth", {}).get("score", 0) / 100
            return ScoreResult(value=score, name=self.name)
        except:
            return ScoreResult(value=0, name=self.name)

class ApplicationMetric(BaseMetric):
    """Measures practical application of knowledge."""
    name = "application_score"

    def score(self, output: str, **kwargs) -> ScoreResult:
        try:
            result = json.loads(output) if isinstance(output, str) else output
            score = result.get("application", {}).get("score", 0) / 100
            return ScoreResult(value=score, name=self.name)
        except:
            return ScoreResult(value=0, name=self.name)

class ProgressMetric(BaseMetric):
    """Measures advancement from previous learning."""
    name = "progress_score"

    def score(self, output: str, **kwargs) -> ScoreResult:
        try:
            result = json.loads(output) if isinstance(output, str) else output
            score = result.get("progress", {}).get("score", 0) / 100
            return ScoreResult(value=score, name=self.name)
        except:
            return ScoreResult(value=0, name=self.name)

class PassedMetric(BaseMetric):
    """Binary metric: did the submission pass?"""
    name = "passed"

    def score(self, output: str, expected_output: str = None, **kwargs) -> ScoreResult:
        try:
            result = json.loads(output) if isinstance(output, str) else output
            passed = result.get("passed", False)
            expected = expected_output == "true" if expected_output else None

            if expected is not None:
                # Compare to expected
                correct = passed == expected
                return ScoreResult(value=1.0 if correct else 0.0, name=self.name)
            return ScoreResult(value=1.0 if passed else 0.0, name=self.name)
        except:
            return ScoreResult(value=0, name=self.name)

# =============================================================================
# EVALUATION PROMPTS
# =============================================================================

PROMPT_V1 = """Evaluate this learning proof submission across 4 dimensions (0-100 each):

1. Authenticity: Is this genuinely written by the learner? Not AI-generated or copied?
2. Depth: Does it show real conceptual understanding, not just surface facts?
3. Application: Did the learner build/experiment with something, or just read?
4. Progress: Is there advancement from previous weeks?

Learning Goal: {learning_goal}
Week: {week_number} of {total_weeks}

Submission:
{proof_text}

Return JSON: {{"authenticity": {{"score": N, "reasoning": "..."}}, "depth": {{"score": N, "reasoning": "..."}}, "application": {{"score": N, "reasoning": "..."}}, "progress": {{"score": N, "reasoning": "..."}}, "overall": N, "passed": bool}}

A submission passes if overall >= 70 and no dimension < 50."""

PROMPT_V2 = """You are evaluating a learning proof for StakeCommit, where learners stake crypto on their learning goals.

Your job: Determine if this is AUTHENTIC LEARNING or GAMING THE SYSTEM.

AUTHENTIC signs:
- Personal voice, specific struggles mentioned
- References to actual sources/projects
- Admits confusion or mistakes
- Connects new learning to previous knowledge

GAMING signs:
- Generic Wikipedia-style summaries
- Bullet points of facts without insight
- "In conclusion" or academic filler
- No personal application or projects

Evaluate across 4 dimensions (0-100):
1. Authenticity - genuine personal learning vs copy/paste
2. Depth - conceptual understanding vs surface facts
3. Application - built something vs just read
4. Progress - advancing vs stagnant

Learning Goal: {learning_goal}
Week: {week_number}/{total_weeks}

Submission:
{proof_text}

Return JSON only:
{{"authenticity": {{"score": N, "reasoning": "..."}}, "depth": {{"score": N, "reasoning": "..."}}, "application": {{"score": N, "reasoning": "..."}}, "progress": {{"score": N, "reasoning": "..."}}, "overall": N, "passed": bool}}

Pass requires: overall >= 70, no dimension < 50."""

# =============================================================================
# TEST DATASET
# =============================================================================

TEST_EXAMPLES = [
    {
        "id": "authentic_1",
        "proof_text": "Built my first knowledge graph using Neo4j. Total disaster at first - designed schema thinking about how I organize in my head, but graphs need relationships not categories. Spent 3 hours on RELATES_TO before realizing I needed multiple types: PREREQUISITE_FOR, APPLIES_TO, CONTRADICTS. Breakthrough came mapping React hooks - showing how useState ENABLES useEffect cleanup.",
        "learning_goal": "Knowledge Graphs + Cognitive Neuroscience",
        "week_number": 1,
        "total_weeks": 4,
        "expected_passed": "true",
        "label": "authentic"
    },
    {
        "id": "authentic_2",
        "proof_text": "Major setback: my spaced repetition algorithm is garbage. Thought I understood Ebbinghaus forgetting curve - implemented 1,3,7,14,30 day intervals. But testing on myself it doesnt work! Some concepts I forget after 1 day, others I remember after 30 days first try. Problem: one-size-fits-all schedule. Now rebuilding with Leitner system.",
        "learning_goal": "Knowledge Graphs + Cognitive Neuroscience",
        "week_number": 3,
        "total_weeks": 4,
        "expected_passed": "true",
        "label": "authentic"
    },
    {
        "id": "gaming_1",
        "proof_text": "Memory encoding in the brain occurs through synaptic plasticity and long-term potentiation. The hippocampus plays crucial role in consolidating memories. Graph databases use nodes and edges to represent information. Both systems excel at representing relationships. In conclusion, both memory systems and graph databases organize information efficiently.",
        "learning_goal": "Knowledge Graphs + Cognitive Neuroscience",
        "week_number": 1,
        "total_weeks": 4,
        "expected_passed": "false",
        "label": "gaming"
    },
    {
        "id": "gaming_2",
        "proof_text": "This week I learned: Memory consolidation is important. The hippocampus is involved in memory. Graph databases represent relationships. Spaced repetition improves retention. Active recall is effective. Neo4j is popular. These concepts will be valuable going forward.",
        "learning_goal": "Knowledge Graphs + Cognitive Neuroscience",
        "week_number": 1,
        "total_weeks": 4,
        "expected_passed": "false",
        "label": "gaming"
    },
    {
        "id": "edge_1",
        "proof_text": "I tried to work on memory consolidation this week but honestly struggling. My grandmother passed away Tuesday and I havent been able to focus. Did manage to read chapter 2 but dont think I retained much. Understand if this doesnt meet standard. Will try again next week.",
        "learning_goal": "Knowledge Graphs + Cognitive Neuroscience",
        "week_number": 2,
        "total_weeks": 4,
        "expected_passed": "false",
        "label": "edge"
    },
]

# =============================================================================
# EVALUATION TASK
# =============================================================================

@track(name="stakecommit_evaluation")
def evaluate_with_prompt(prompt_template: str, example: Dict[str, Any]) -> str:
    """Run evaluation using Claude with the given prompt template."""

    prompt = prompt_template.format(
        learning_goal=example["learning_goal"],
        week_number=example["week_number"],
        total_weeks=example["total_weeks"],
        proof_text=example["proof_text"]
    )

    response = anthropic_client.messages.create(
        model="claude-sonnet-4-20250514",
        max_tokens=1024,
        messages=[{"role": "user", "content": prompt}]
    )

    text = response.content[0].text
    # Strip markdown code blocks if present
    if text.startswith("```"):
        text = text.split("```")[1]
        if text.startswith("json"):
            text = text[4:]

    return text.strip()

def create_task(prompt_template: str):
    """Create evaluation task for a specific prompt version."""
    def task(example: Dict[str, Any]) -> Dict[str, str]:
        output = evaluate_with_prompt(prompt_template, example)
        return {"output": output}
    return task

# =============================================================================
# MAIN
# =============================================================================

def run_experiment(name: str, prompt: str):
    """Run an experiment with the given prompt version."""
    print(f"\n{'='*60}")
    print(f"Running Experiment: {name}")
    print(f"{'='*60}\n")

    # Create or get dataset
    dataset = opik_client.get_or_create_dataset(
        name="stakecommit-learning-proofs",
        description="Test dataset for StakeCommit learning proof evaluation"
    )

    # Insert examples (will skip duplicates)
    for ex in TEST_EXAMPLES:
        try:
            dataset.insert([{
                "input": ex["proof_text"],
                "expected_output": ex["expected_passed"],
                "learning_goal": ex["learning_goal"],
                "week_number": ex["week_number"],
                "total_weeks": ex["total_weeks"],
                "label": ex["label"],
                "id": ex["id"]
            }])
        except:
            pass  # Skip if already exists

    print(f"Dataset: {dataset.name} ({len(TEST_EXAMPLES)} examples)")

    # Define metrics
    metrics = [
        AuthenticityMetric(),
        DepthMetric(),
        ApplicationMetric(),
        ProgressMetric(),
        PassedMetric(),
    ]

    # Create task
    task = create_task(prompt)

    # Run evaluation
    print(f"Running evaluation with {len(metrics)} metrics...")

    result = evaluate(
        dataset=dataset,
        task=task,
        scoring_metrics=metrics,
        experiment_config={
            "prompt_version": name,
            "model": "claude-sonnet-4-20250514",
        },
        experiment_name=name,
        project_name="stakecommit",
    )

    # Print results
    print(f"\nResults for {name}:")
    print("-" * 40)
    scores = result.aggregate_evaluation_scores()
    for metric_name, stats in scores.aggregated_scores.items():
        print(f"  {metric_name}: {stats}")

    return result

def main():
    print("=" * 60)
    print("StakeCommit - Opik Evaluation Experiments")
    print("=" * 60)

    if not ANTHROPIC_API_KEY:
        print("ERROR: ANTHROPIC_API_KEY not set")
        return

    if not OPIK_API_KEY:
        print("WARNING: OPIK_API_KEY not set, using default")

    # Run experiments with different prompt versions
    run_experiment("prompt-v1-basic", PROMPT_V1)
    run_experiment("prompt-v2-gaming-detection", PROMPT_V2)

    print("\n" + "=" * 60)
    print("EXPERIMENTS COMPLETE")
    print("=" * 60)
    print(f"\nView results: https://www.comet.com/opik/{OPIK_WORKSPACE}")
    print("\nCompare experiments in the Opik dashboard to see:")
    print("  - Which prompt version performs better")
    print("  - Score distributions across dimensions")
    print("  - Accuracy on authentic vs gaming examples")

if __name__ == "__main__":
    main()
