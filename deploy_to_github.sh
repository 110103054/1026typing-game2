#!/usr/bin/env bash
# deploy_to_github.sh
# Helper script to push the typing-game project to your GitHub repository.
# Usage: ./deploy_to_github.sh <your-repo-url>
# Example: ./deploy_to_github.sh https://github.com/110103054/1026typing-game2.git

set -e

if [ -z "$1" ]; then
  echo "Usage: ./deploy_to_github.sh <repo-url>" >&2
  exit 1
fi

REPO="$1"

# Initialize git if needed
git rev-parse --is-inside-work-tree 2>/dev/null || git init

# Add or replace remote named origin
if git remote | grep -q origin; then
  git remote set-url origin "$REPO"
else
  git remote add origin "$REPO"
fi

# Stage and commit all changes
git add -A
if ! git diff --cached --quiet; then
  git commit -m "Deploy typing game to GitHub Pages"
fi

# Ensure branch is main
git branch -M main

echo "Pushing to $REPO ..."

git push -u origin main

echo "Push complete. Check GitHub Actions for deployment status."
