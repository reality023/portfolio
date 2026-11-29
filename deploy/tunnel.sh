#!/usr/bin/env bash
# 이 컴퓨터의 http://localhost:3100 으로 서버의 배포본을 본다. Ctrl+C로 종료.
exec ssh -N -o IdentitiesOnly=yes -i "${SSH_KEY:-$HOME/.ssh/gridy_server_ed25519}" -L 3100:127.0.0.1:3100 "${SERVER:-reality023@gridy.kr}"
