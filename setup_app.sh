#!/bin/bash
# One-time setup of your own copy of the Flight Maps app.
# Usage: bash setup_app.sh <your-github-username>
# Then create an EMPTY public repo named <your-github-username>.github.io and push this folder to it.
set -e
U="$1"; [ -n "$U" ] || { echo "usage: bash setup_app.sh <github-username>"; exit 1; }
cd "$(dirname "$0")"
grep -rl "YOURGITHUB" . --exclude-dir=lib --exclude=setup_app.sh | xargs sed -i "s/YOURGITHUB/$U/g"
echo "App set up for https://$U.github.io (repo $U/$U.github.io)."
