#!/bin/bash
# Usage: scripts/secscan.sh <dir>. Allowlists only React's empty HTML markers and
# Next's internal "localhost" URL-parser check.
# Security scan of a static build dir. Prints each check with its hit count; files listed when > 0.
D="$1"; cd "$D" || exit 2
total=0
chk() { local name="$1"; shift; local hits; hits=$(grep -rlaE "$@" --exclude-dir=.git . 2>/dev/null); local n=$(printf "%s" "$hits" | grep -c .); total=$((total+n)); printf "%-34s %s\n" "$name" "$n"; [ "$n" -gt 0 ] && printf "%s\n" "$hits" | head -5 | sed 's/^/    /'; }
chki() { local name="$1"; shift; local hits; hits=$(grep -rilaE "$@" --exclude-dir=.git . 2>/dev/null); local n=$(printf "%s" "$hits" | grep -c .); total=$((total+n)); printf "%-34s %s\n" "$name" "$n"; [ "$n" -gt 0 ] && printf "%s\n" "$hits" | head -5 | sed 's/^/    /'; }
chk  "openai/anthropic sk-"            'sk-[A-Za-z0-9_-]{16,}'
chk  "stripe pk_/sk_ live|test"        '(pk|sk|rk)_(live|test)_[A-Za-z0-9]{8,}'
chk  "AWS AKIA"                        'AKIA[0-9A-Z]{16}'
chk  "GitHub ghp_/gho_/ghs_/github_pat" '(gh[pousr]_[A-Za-z0-9]{20,}|github_pat_)'
chk  "Slack xox"                       'xox[abpr]-'
chk  "Google AIza"                     'AIza[0-9A-Za-z_-]{30,}'
chk  "private key block"               'BEGIN [A-Z ]*PRIVATE KEY'
chki "FAL key/name"                    '(FAL_KEY|fal\.ai|fal_key)'
chki "VAPI / vapi"                     'vapi'
chki "UUID"                            '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}'
chk  "/Users paths"                    '/Users/'
chk  "ts.net (tailnet)"                'ts\.net'
# localhost: allowlist exactly Next's URL-parser check '"localhost"===' (framework code, not a host we call)
hits=$(grep -rlaE '(127\.0\.0\.1|localhost)' --exclude-dir=.git . | while read f; do grep -oaE '.{0,12}(127\.0\.0\.1|localhost).{0,4}' "$f" | grep -vqF '"localhost"===' && echo "$f"; done); n=$(printf "%s" "$hits" | grep -c .); total=$((total+n)); printf "%-34s %s\n" "127.0.0.1 / localhost" "$n"; [ "$n" -gt 0 ] && printf "%s\n" "$hits" | sed 's/^/    /'
al=$(grep -rlaF '"localhost"===' --exclude-dir=.git . | wc -l | tr -d ' '); printf "%-34s %s  (allowlisted: Next URL parser)\n" "  framework localhost check" "$al"
chki "@gmail"                          '@gmail'
chk  "_research"                       '_research'
chk  "DIVA"                            'DIVA'
# HTML comments other than React's empty markers (<!--$-->, <!--/$-->, <!--$?-->, <!--$!-->, <!-- -->)
hits=$(find . -path ./.git -prune -o -name '*.html' -print | while read f; do grep -oaE '<!--([^-]|-[^-])*-->' "$f" | grep -vqE '^<!--(\$|/\$|\$\?|\$!| )-->$' && echo "$f"; done); n=$(printf "%s" "$hits" | grep -c .); total=$((total+n)); printf "%-34s %s\n" "HTML comments (non-React)" "$n"; [ "$n" -gt 0 ] && printf "%s\n" "$hits" | head -5 | sed 's/^/    /'
n=$(find . -path ./.git -prune -o \( -name '*.map' -o -name '.env*' -o -name '*.md' \) -print | grep -v '^./README.md$' | wc -l | tr -d ' '); total=$((total+n)); printf "%-34s %s\n" "*.map / .env* / *.md (not README)" "$n"
n=$(find . -mindepth 2 -name '.git' | wc -l | tr -d ' '); total=$((total+n)); printf "%-34s %s\n" "nested .git" "$n"
echo "TOTAL HITS: $total"
