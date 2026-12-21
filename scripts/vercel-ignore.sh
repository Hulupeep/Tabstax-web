#!/usr/bin/env bash
# Vercel Ignored Build Step. Exit 0 = skip the build, exit 1 = build.
# Skips preview builds for builder branches (heystax/*, claude/*, cursor/*)
# unless the last commit message contains [vercel-preview], and skips pure
# "merge main into branch" commits. Always builds main. When unsure, builds.
# Env from Vercel: VERCEL_GIT_COMMIT_REF, VERCEL_GIT_COMMIT_MESSAGE, VERCEL_ENV.

REF="${VERCEL_GIT_COMMIT_REF:-}"
MSG="${VERCEL_GIT_COMMIT_MESSAGE:-}"

build() { echo "vercel-ignore: building ($1)"; exit 1; }
skip()  { echo "vercel-ignore: skipping ($1)"; exit 0; }

# 1. Production always builds: the main branch, or any branch Vercel treats as
# the production branch (VERCEL_ENV=production, e.g. staging on timebreez-staging).
[ "$REF" = "main" ] && build "main branch"
[ "${VERCEL_ENV:-}" = "production" ] && build "production environment"

# 2. Builder branches skip unless the commit message opts in.
case "$REF" in
  heystax/*|claude/*|cursor/*)
    case "$MSG" in
      *"[vercel-preview]"*) build "builder branch with [vercel-preview]" ;;
      *) skip "builder branch $REF" ;;
    esac
    ;;
esac

# 3. Pure "merge main into branch" commit: second parent is on origin/main.
LINE="$(git rev-list --parents -n 1 HEAD 2>/dev/null)" || build "no git history"
set -- $LINE
if [ "$#" -ge 3 ]; then
  P2="$3"
  # Vercel clones shallow; fetch main so we can test ancestry. Failure means build.
  git fetch --quiet --depth=200 origin "+main:refs/remotes/origin/main" 2>/dev/null || build "cannot fetch origin/main"
  if git cat-file -e "$P2^{commit}" 2>/dev/null; then
    if git merge-base --is-ancestor "$P2" origin/main 2>/dev/null; then
      skip "merge of main into $REF"
    fi
  else
    build "second parent missing from shallow history"
  fi
fi

build "default"
