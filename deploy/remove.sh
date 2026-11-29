#!/usr/bin/env bash
# 이 배포가 만든 것(portfolio-next 컨테이너/이미지, ~/docker/portfolio-next)만 이름으로 지운다.
# 다른 컨테이너·이미지·볼륨·네트워크는 건드리지 않는다. nginx/DNS/인증서는 별도(README 참고).
set -euo pipefail
SSH_KEY="${SSH_KEY:-$HOME/.ssh/gridy_server_ed25519}"
SERVER="${SERVER:-reality023@gridy.kr}"
ssh -o IdentitiesOnly=yes -o BatchMode=yes -i "$SSH_KEY" "$SERVER" '
  set -e
  docker rm -f portfolio-next 2>/dev/null || true
  docker rmi portfolio-next:latest 2>/dev/null || true
  rm -rf "$HOME/docker/portfolio-next"
  echo "제거 완료. 남은 컨테이너:"; docker ps --format "{{.Names}}" | sort | tr "\n" " "; echo
'
