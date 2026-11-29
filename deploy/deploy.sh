#!/usr/bin/env bash
# 사용법: deploy/deploy.sh   (저장소 어디서 실행해도 된다)
# 커밋된 HEAD만 서버로 보내고(작업 폴더의 미커밋 변경은 배포되지 않음),
# 서버에서 이미지를 빌드해 portfolio-next 컨테이너만 교체한다.
set -euo pipefail

SSH_KEY="${SSH_KEY:-$HOME/.ssh/gridy_server_ed25519}"
SERVER="${SERVER:-reality023@gridy.kr}"
REMOTE_DIR="${REMOTE_DIR:-docker/portfolio-next}"   # 서버 홈 기준
SSH=(ssh -o IdentitiesOnly=yes -o BatchMode=yes -i "$SSH_KEY" "$SERVER")

REPO="$(cd "$(dirname "$0")/.." && pwd)"
cd "$REPO"
COMMIT="$(git rev-parse HEAD)"
SUBJECT="$(git log -1 --format=%s HEAD)"
echo "==> 배포 커밋: ${COMMIT:0:10} $SUBJECT"
if [ -n "$(git status --porcelain -- . ':!deploy')" ]; then
  echo "    (참고: 작업 폴더에 미커밋 변경이 있다. 배포에는 포함되지 않는다.)"
fi

# deploy/ 스크립트·Dockerfile·compose는 커밋 여부와 관계없이 현재 파일을 쓴다.
SNAP="$(mktemp -d)"; trap 'rm -rf "$SNAP"' EXIT

echo "==> 기존 컨테이너 상태 기록"
"${SSH[@]}" "docker ps --format '{{.Names}} {{.Status}}' | sort" > "$SNAP/before.txt"
wc -l < "$SNAP/before.txt" | xargs echo "    실행 중 컨테이너 수:"

echo "==> 소스 전송 (design/, docs/, deploy/ 제외)"
git archive --format=tar HEAD -- . ':(exclude)design' ':(exclude)docs' ':(exclude)deploy' \
  | "${SSH[@]}" "set -e; cd ~; mkdir -p $REMOTE_DIR; cd $REMOTE_DIR; rm -rf src.new; mkdir src.new; tar -x -C src.new; rm -rf src.old; [ -d src ] && mv src src.old || true; mv src.new src; rm -rf src.old"
{ echo "commit=$COMMIT"; echo "subject=$SUBJECT"; echo "deployed_at=$(date -u +%FT%TZ)"; } \
  | "${SSH[@]}" "cat > ~/$REMOTE_DIR/REVISION"
cat "$REPO/deploy/compose.yaml" | "${SSH[@]}" "cat > ~/$REMOTE_DIR/compose.yaml"
cat "$REPO/deploy/Dockerfile"   | "${SSH[@]}" "cat > ~/$REMOTE_DIR/Dockerfile"

echo "==> 서버에서 빌드 및 컨테이너 교체"
"${SSH[@]}" "cd ~/$REMOTE_DIR && docker compose build && docker compose up -d --remove-orphans"

echo "==> 헬스체크 대기"
for i in $(seq 1 30); do
  st="$("${SSH[@]}" "docker inspect -f '{{.State.Health.Status}}' portfolio-next" 2>/dev/null || true)"
  [ "$st" = healthy ] && break; sleep 3
done
echo "    portfolio-next: ${st:-unknown}"

echo "==> 기존 컨테이너 상태 비교"
"${SSH[@]}" "docker ps --format '{{.Names}} {{.Status}}' | sort" > "$SNAP/after.txt"
# portfolio-next 줄은 제외하고, 기존 컨테이너가 모두 그대로 떠 있는지 이름 기준으로 확인
if comm -23 <(cut -d' ' -f1 "$SNAP/before.txt") <(cut -d' ' -f1 "$SNAP/after.txt") | grep .; then
  echo "!! 위 컨테이너가 사라졌다. 확인 필요."; exit 1
fi
grep -E 'unhealthy|Restarting' "$SNAP/after.txt" && { echo "!! 비정상 컨테이너가 있다."; exit 1; } || echo "    기존 컨테이너 모두 정상"

echo "==> 서버 로컬 응답 확인"
"${SSH[@]}" "curl -s -o /dev/null -w '    / -> HTTP %{http_code}\n' http://127.0.0.1:3100/; curl -s http://127.0.0.1:3100/ | grep -o '<title>[^<]*</title>'"
[ "${st:-}" = healthy ] || { echo "!! 헬스체크 실패: ssh로 'docker logs portfolio-next' 확인"; exit 1; }
echo "완료. 터널 확인: deploy/README.md 참고"
