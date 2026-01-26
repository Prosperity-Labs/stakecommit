#!/usr/bin/env python3
"""
Opik Agent Optimizer for StakeCommit

This script demonstrates how to use Opik's Agent Optimizer to automatically
improve the evaluation prompts for assessing learning proofs.

Usage:
    pip install opik opik-optimizer anthropic
    python scripts/opik-optimizer.py

The optimizer will:
1. Load the test dataset
2. Run optimization trials with different prompt variations
3. Log all trials to Opik dashboard
4. Output the best performing prompt
"""

import os
import json
from typing import Any

# Check for required packages
try:
    import opik
    from opik_optimizer import MetaPromptOptimizer, ChatPrompt
    from opik.evaluation.metrics import LevenshteinRatio
except ImportError:
    print("Installing required packages...")
    os.system("pip install opik opik-optimizer anthropic")
    import opik
    from opik_optimizer import MetaPromptOptimizer, ChatPrompt
    from opik.evaluation.metrics import LevenshteinRatio

# Configure Opik
OPIK_API_KEY = os.getenv("OPIK_API_KEY", "")
OPIK_WORKSPACE = os.getenv("OPIK_WORKSPACE", "stakecommit")

if not OPIK_API_KEY:
    print("Warning: OPIK_API_KEY not set. Set it in .env.local or environment.")

# Initialize Opik client
opik.configure(
    api_key=OPIK_API_KEY,
    workspace=OPIK_WORKSPACE,
)

# Base evaluation prompt (to be optimized)
BASE_PROMPT = """You are an AI evaluator for StakeCommit, a learning commitment platform.

Evaluate the following learning proof submission across 4 dimensions:
1. Authenticity (0-100): Is this genuinely written by the learner? Not AI-generated or copied?
2. Depth (0-100): Does it show real conceptual understanding, not just surface facts?
3. Application (0-100): Did the learner build/experiment with something, or just read?
4. Progress (0-100): Is there advancement from previous weeks?

Learning Goal: {learning_goal}
Week: {week_number} of {total_weeks}

Submission:
{proof_text}

Return a JSON object with:
- dimensions: array of {name, score, feedback}
- overallScore: weighted average
- overallFeedback: summary
- passed: boolean (overall >= 70, no dimension < 50)
"""

# Test dataset for optimization
TEST_DATASET = [
    {
        "input": {
            "learning_goal": "Learn Rust programming",
            "week_number": 1,
            "total_weeks": 4,
            "proof_text": "This week I dove into Rust's ownership system. The key insight is that Rust enforces memory safety at compile time through three rules: each value has one owner, ownership can be transferred (moved), and references must not outlive the data they point to. I struggled with the borrow checker initially but realized it's actually preventing bugs I would have written in C++. Built a small CLI tool that parses CSV files - the error handling with Result<T, E> feels verbose but forces me to handle edge cases."
        },
        "expected_passed": True,
        "expected_min_score": 75,
    },
    {
        "input": {
            "learning_goal": "Learn machine learning",
            "week_number": 2,
            "total_weeks": 4,
            "proof_text": "Machine learning is a subset of artificial intelligence that enables computers to learn from data. There are three main types: supervised learning, unsupervised learning, and reinforcement learning. Popular algorithms include linear regression, decision trees, and neural networks."
        },
        "expected_passed": False,
        "expected_min_score": 30,
    },
    {
        "input": {
            "learning_goal": "Master knowledge graphs",
            "week_number": 1,
            "total_weeks": 4,
            "proof_text": "Knowledge graphs are fascinating! I spent this week exploring Neo4j and understanding how graph databases differ from relational ones. The key insight: relationships are first-class citizens, not afterthoughts joined at query time. I built a small knowledge graph of my learning journey itself - nodes for concepts I'm learning, edges for 'requires', 'relates-to', 'contradicts'. Already seeing connections I missed before. The Cypher query language feels natural for traversal patterns."
        },
        "expected_passed": True,
        "expected_min_score": 80,
    },
]


def evaluation_task(prompt: ChatPrompt, input_data: dict) -> str:
    """Task function that runs the evaluation with a given prompt."""
    import anthropic

    client = anthropic.Anthropic()

    # Format the prompt with input data
    formatted_prompt = prompt.format(**input_data)

    response = client.messages.create(
        model="claude-sonnet-4-20250514",
        max_tokens=1024,
        messages=[{"role": "user", "content": formatted_prompt}]
    )

    return response.content[0].text


def scoring_function(output: str, expected: dict) -> float:
    """Score the evaluation output against expected results."""
    try:
        # Parse the JSON output
        result = json.loads(output.strip().replace("```json", "").replace("```", ""))

        score = 0.0

        # Check if passed matches expected
        if result.get("passed") == expected["expected_passed"]:
            score += 0.5

        # Check if overall score is in expected range
        overall_score = result.get("overallScore", 0)
        if expected["expected_passed"]:
            if overall_score >= expected["expected_min_score"]:
                score += 0.5
        else:
            if overall_score < 70:
                score += 0.5

        return score
    except Exception as e:
        print(f"Scoring error: {e}")
        return 0.0


def run_optimization():
    """Run the Opik Agent Optimizer on our evaluation prompt."""
    print("=" * 60)
    print("StakeCommit - Opik Agent Optimizer")
    print("=" * 60)
    print()

    # Create the base prompt as a ChatPrompt
    base_chat_prompt = ChatPrompt(messages=[
        {"role": "user", "content": BASE_PROMPT}
    ])

    # Initialize the optimizer
    optimizer = MetaPromptOptimizer(
        model="claude-sonnet-4-20250514",
        project_name="stakecommit-evaluation-optimizer",
    )

    # Create dataset for optimization
    dataset = opik.Dataset(name="stakecommit-test-cases")
    for i, test_case in enumerate(TEST_DATASET):
        dataset.insert([{
            "id": f"test-{i}",
            "input": test_case["input"],
            "expected_passed": test_case["expected_passed"],
            "expected_min_score": test_case["expected_min_score"],
        }])

    print(f"Created dataset with {len(TEST_DATASET)} test cases")
    print()

    # Run optimization
    print("Starting optimization trials...")
    print("This will test different prompt variations and log to Opik.")
    print()

    result = optimizer.optimize(
        prompt=base_chat_prompt,
        task=evaluation_task,
        dataset=dataset,
        scoring_function=scoring_function,
        num_trials=5,  # Number of prompt variations to try
    )

    print()
    print("=" * 60)
    print("OPTIMIZATION COMPLETE")
    print("=" * 60)
    print()
    print(f"Best Score: {result.best_score:.2f}")
    print()
    print("Best Prompt:")
    print("-" * 40)
    print(result.best_prompt.messages[0]["content"][:500] + "...")
    print()
    print(f"View full results in Opik Dashboard: https://www.comet.com/opik/{OPIK_WORKSPACE}")

    return result


def demo_mode():
    """Run a simple demo without full optimization."""
    print("=" * 60)
    print("StakeCommit - Opik Agent Optimizer (Demo Mode)")
    print("=" * 60)
    print()
    print("This demo shows how the Opik Agent Optimizer works:")
    print()
    print("1. BASE PROMPT (to be optimized):")
    print("-" * 40)
    print(BASE_PROMPT[:300] + "...")
    print()
    print("2. TEST DATASET:")
    print("-" * 40)
    for i, case in enumerate(TEST_DATASET):
        print(f"  Case {i+1}: {case['input']['learning_goal'][:30]}...")
        print(f"    Expected: {'PASS' if case['expected_passed'] else 'FAIL'}")
    print()
    print("3. OPTIMIZATION PROCESS:")
    print("-" * 40)
    print("  - MetaPromptOptimizer uses an LLM to generate prompt variations")
    print("  - Each variation is tested against the dataset")
    print("  - Scoring function evaluates accuracy")
    print("  - All trials logged to Opik dashboard")
    print()
    print("To run full optimization:")
    print("  1. Set OPIK_API_KEY and ANTHROPIC_API_KEY")
    print("  2. Run: python scripts/opik-optimizer.py --run")
    print()
    print(f"Opik Dashboard: https://www.comet.com/opik/{OPIK_WORKSPACE}")


if __name__ == "__main__":
    import sys

    if "--run" in sys.argv:
        run_optimization()
    else:
        demo_mode()
