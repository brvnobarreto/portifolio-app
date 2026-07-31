#!/usr/bin/env bash
#
# Atualiza o portifolio-app na VPS Oracle.
#
# Sincroniza o código-fonte (sem node_modules/dist/.env) e reconstrói os
# containers do stack isolado `portifolio` em /opt/portifolio. NÃO toca nos
# demais apps da VPS (gestao, petr, site-auth) nem no Caddy.
#
# Segredos (/opt/portifolio/.env) já vivem na VPS e NÃO são sobrescritos
# (preservados pelos --exclude). A foto do hero (frontend/public/portrait.jpg)
# É sincronizada normalmente.
#
# Uso:  ./deploy/deploy.sh
set -euo pipefail

SSH_HOST="${PORTIFOLIO_SSH_HOST:-vps}"   # alias do ~/.ssh/config
REMOTE_DIR="/opt/portifolio"
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

EXCLUDES=(--exclude node_modules --exclude dist --exclude '.git'
          --exclude '.env' --exclude '.env.*' --exclude coverage)

echo "→ Sincronizando backend…"
rsync -az --delete -e ssh "${EXCLUDES[@]}" \
  "$ROOT/backend/" "$SSH_HOST:$REMOTE_DIR/backend/"

echo "→ Sincronizando frontend…"
rsync -az --delete -e ssh "${EXCLUDES[@]}" \
  "$ROOT/frontend/" "$SSH_HOST:$REMOTE_DIR/frontend/"

echo "→ Enviando docker-compose…"
rsync -az -e ssh "$ROOT/deploy/docker-compose.vps.yml" \
  "$SSH_HOST:$REMOTE_DIR/docker-compose.yml"

echo "→ Reconstruindo e subindo containers…"
ssh "$SSH_HOST" "cd $REMOTE_DIR && docker compose -p portifolio up -d --build"

echo "→ Verificando saúde…"
ssh "$SSH_HOST" 'docker run --rm --network stack_web curlimages/curl:latest \
  -s -o /dev/null -w "web -> %{http_code}\n" http://portifolio-web:80'

echo "✓ Deploy concluído: https://brvnobarreto.com"
