#!/usr/bin/env bash
# Scan the staged files for secrets and personal data. Run from the repo root after `git add`.
set -u
fail=0
pat='AIza[0-9A-Za-z_-]{20}|sk-[A-Za-z0-9]{20}|ghp_[A-Za-z0-9]{20}|gho_[A-Za-z0-9]{20}|[0-9]{8,10}:AA[0-9A-Za-z_-]{30}|PRIVATE KEY|postgres://[^ ]*:[^ ]*@|/home/[a-z]|80997|Untermenzing|Allach|Korbinian|mahdi\.tlby|@gmail\.com'
if git grep --cached -nIE "$pat" -- . ':!tools/scan.sh'; then echo "FAIL: pattern match"; fail=1; fi
bad=$(git ls-files | grep -E '(^|/)(\.env|\.dev\.vars|node_modules|\.wrangler|\.claude|shots)(/|$)|\.(db|sqlite|log)$')
[ -n "$bad" ] && { echo "FAIL: forbidden files:"; echo "$bad"; fail=1; }
[ $fail = 0 ] && echo "scan OK ($(git ls-files | wc -l) files)"
exit $fail
