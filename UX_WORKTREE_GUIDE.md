# UX Improvements Worktree Setup Guide

## Quick Setup (If Git Already Initialized)

### 1. Create UX Branch (from your current branch)
```bash
cd /home/prosperitylabs/Desktop/development/stakecommit
git checkout -b ux-improvements  # or whatever branch name you prefer
```

### 2. Create Worktree
```bash
# Create worktree in a separate directory
git worktree add ../stakecommit-ux ux-improvements

# Now you have:
# - Main repo: stakecommit/ (your Claude Code branch)
# - UX worktree: stakecommit-ux/ (ux-improvements branch)
```

### 3. Work in the UX Worktree
```bash
cd ../stakecommit-ux
# Make your UX changes here
# Commit as normal - it will be on the ux-improvements branch
```

### 4. Switch Between Worktrees
```bash
# Work on Claude Code stuff
cd ../stakecommit
git checkout your-claude-code-branch

# Work on UX improvements
cd ../stakecommit-ux
# Already on ux-improvements branch
```

### 5. Merge When Ready
```bash
# From main repo
cd ../stakecommit
git checkout main  # or your main branch
git merge ux-improvements
```

### 6. Remove Worktree (when done)
```bash
cd ../stakecommit
git worktree remove ../stakecommit-ux
```

---

## Alternative: Use the Setup Script

If you want to automate the setup:

```bash
cd /home/prosperitylabs/Desktop/development/stakecommit
./setup-ux-branch.sh
```

---

## Recommended UX Features to Implement

Based on the analysis, here's a prioritized list for the UX branch:

### Phase 1: High Impact, Quick Wins
1. **Enhanced Evaluation Feedback** (`src/components/EvaluationFeedback.tsx`)
   - Show specific improvement suggestions
   - Week-over-week comparison
   - Actionable tips per dimension

2. **Deadline Reminders** (`src/components/DeadlineReminder.tsx`)
   - Dashboard countdown widget
   - Email notification setup (later)

3. **Improved Submission Page** (`src/app/submit/page.tsx`)
   - Submission template
   - File upload component
   - Auto-save drafts

### Phase 2: Engagement
4. **Progress Visualization** (`src/components/ProgressCharts.tsx`)
   - Score trends chart
   - Dimension breakdown (radar chart)

5. **Onboarding Flow** (`src/app/onboarding/page.tsx`)
   - Interactive tutorial
   - Example proofs

---

## File Structure for UX Branch

```
stakecommit-ux/
├── src/
│   ├── components/
│   │   ├── EvaluationFeedback.tsx      # NEW
│   │   ├── DeadlineReminder.tsx         # NEW
│   │   ├── ProgressCharts.tsx           # NEW
│   │   ├── SubmissionTemplate.tsx      # NEW
│   │   └── FileUpload.tsx                # NEW
│   ├── app/
│   │   ├── onboarding/
│   │   │   └── page.tsx                 # NEW
│   │   └── submit/
│   │       └── page.tsx                  # MODIFY
│   └── lib/
│       ├── notifications/
│       │   └── reminders.ts             # NEW
│       └── storage/
│           └── drafts.ts                # NEW
```

---

## Tips

- **Keep commits small**: One feature per commit
- **Test in worktree**: Make sure everything works before merging
- **Sync regularly**: Pull changes from main branch into worktree
- **Document changes**: Update UX_ANALYSIS.md as you implement features

---

## Need Help?

If you want me to start implementing features in the worktree, just:
1. Set up the worktree (using script or manual commands above)
2. Let me know which feature to start with
3. I'll work in the `stakecommit-ux/` directory
