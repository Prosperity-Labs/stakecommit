#!/bin/bash
# Setup script for UX improvements branch with worktree

set -e

REPO_DIR="/home/prosperitylabs/Desktop/development/stakecommit"
WORKTREE_DIR="/home/prosperitylabs/Desktop/development/stakecommit-ux"
BRANCH_NAME="ux-improvements"

cd "$REPO_DIR"

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "Initializing git repository..."
    git init
    git add .
    git commit -m "Initial commit - StakeCommit project"
    echo "✓ Git repository initialized"
else
    echo "✓ Git repository already exists"
fi

# Check current branch
CURRENT_BRANCH=$(git branch --show-current 2>/dev/null || echo "main")
echo "Current branch: $CURRENT_BRANCH"

# Create UX branch if it doesn't exist
if git show-ref --verify --quiet refs/heads/$BRANCH_NAME; then
    echo "Branch $BRANCH_NAME already exists"
else
    echo "Creating branch $BRANCH_NAME..."
    git checkout -b $BRANCH_NAME
    echo "✓ Branch $BRANCH_NAME created"
fi

# Check if worktree already exists
if [ -d "$WORKTREE_DIR" ]; then
    echo "⚠ Worktree directory already exists at $WORKTREE_DIR"
    echo "Remove it first if you want to recreate: rm -rf $WORKTREE_DIR"
else
    echo "Creating worktree at $WORKTREE_DIR..."
    git worktree add "$WORKTREE_DIR" $BRANCH_NAME
    echo "✓ Worktree created"
fi

echo ""
echo "=========================================="
echo "Worktree setup complete!"
echo "=========================================="
echo ""
echo "Main repo:     $REPO_DIR (branch: $CURRENT_BRANCH)"
echo "UX worktree:  $WORKTREE_DIR (branch: $BRANCH_NAME)"
echo ""
echo "To switch to UX worktree:"
echo "  cd $WORKTREE_DIR"
echo ""
echo "To remove worktree later:"
echo "  git worktree remove $WORKTREE_DIR"
echo ""
