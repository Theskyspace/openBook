#!/bin/bash

# Sync from Obsidian vault to content folder
rsync -av --delete \
  --exclude='.obsidian' \
  --exclude='.trash' \
  --exclude='.DS_Store' \
  /Users/akash/workspace/openbook/ \
  /Users/akash/workspace/108labs/openbook/content/

# Commit and push
cd /Users/akash/workspace/108labs/openbook
git add .
git commit -m "Update content $(date '+%Y-%m-%d %H:%M')"
git push

echo "Published!"
