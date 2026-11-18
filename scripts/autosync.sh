#!/bin/bash
# Sincronización automática con GitHub. La ejecuta Claude Code al terminar cada respuesta (hook Stop).
# Guarda los cambios, trae lo último del repositorio y sube. Nunca bloquea a Claude: siempre sale con 0.
cd "$(git rev-parse --show-toplevel 2>/dev/null)" || exit 0
git remote get-url origin >/dev/null 2>&1 || exit 0
if [ -n "$(git status --porcelain)" ]; then
  git add -A
  cambios=$(git diff --cached --name-only | head -4 | xargs -n1 basename 2>/dev/null | tr '\n' ' ')
  git commit -q -m "auto: ${cambios:-cambios}" || true
fi
if ! git pull -q --rebase --autostash origin main 2>/tmp/ws_pull.err; then
  git rebase --abort 2>/dev/null
  echo "autosync: no se pudieron traer los cambios del repositorio ($(head -1 /tmp/ws_pull.err)). Pide a Claude que lo resuelva." >&2
  exit 0
fi
git push -q origin HEAD:main 2>/tmp/ws_push.err || echo "autosync: no se pudo subir a GitHub ($(head -1 /tmp/ws_push.err)). Pide a Claude: 'revisa la conexión con GitHub'." >&2
exit 0
