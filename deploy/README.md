# 포트폴리오 배포 (미니 PC)

Next.js 사이트를 서버(`gridy-server`)에 Docker Compose로 올린다. 서버의 다른 서비스와 같은 관례를 따른다
(`~/docker/<이름>/`, `restart: unless-stopped`, healthcheck, `127.0.0.1`에만 바인딩).

| 항목 | 값 |
|---|---|
| 서버 | `reality023@gridy.kr` (키: `~/.ssh/gridy_server_ed25519`) |
| 서버 폴더 | `~/docker/portfolio-next/` (`src/`, `compose.yaml`, `Dockerfile`, `REVISION`) |
| 컨테이너 / 이미지 | `portfolio-next` / `portfolio-next:latest` |
| 주소 | `127.0.0.1:3100` (서버 로컬 전용, 외부 노출 없음) |
| 기존 사이트 | `~/docker/portfolio`, 컨테이너 `portfolio-web`(127.0.0.1:9000). **건드리지 않는다.** |

## 다시 배포

```sh
deploy/deploy.sh
```

- 보내는 것은 **커밋된 HEAD**뿐이다(`git archive`). 작업 폴더의 미커밋 변경은 배포되지 않는다.
  배포 전에 사이트 수정을 커밋했는지 확인한다.
- `design/`, `docs/`, `deploy/`는 서버로 보내지 않는다(`design/pome-blurred/originals`에 개인정보 원본이 있음).
- 서버에서 이미지를 빌드하고 `portfolio-next` 컨테이너만 교체한다. 배포 전후 기존 컨테이너 상태를 비교해 이상이 있으면 실패로 끝난다.
- 어느 커밋이 올라가 있는지: `ssh -o IdentitiesOnly=yes -i ~/.ssh/gridy_server_ed25519 reality023@gridy.kr cat docker/portfolio-next/REVISION`
- 시크릿은 쓰지 않는다. 환경변수 파일(`.env*`)은 전송되지 않는다.

## 이 컴퓨터에서 결과 보기 (ssh 터널)

```sh
deploy/tunnel.sh      # 그대로 두고 브라우저에서 http://localhost:3100 (Ctrl+C로 종료)
```

한 줄로 쓰려면:
`ssh -N -o IdentitiesOnly=yes -i ~/.ssh/gridy_server_ed25519 -L 3100:127.0.0.1:3100 reality023@gridy.kr`
(이 컴퓨터의 3000번은 개발 서버라 3100을 쓴다.)

## 자동 시작

컨테이너는 `restart: unless-stopped`이고 서버의 docker(`snap.docker.dockerd`)가 enabled라서 재부팅 뒤 자동으로 올라온다.
확인: `docker inspect -f '{{.HostConfig.RestartPolicy.Name}}' portfolio-next` , `systemctl is-enabled snap.docker.dockerd`

## 제거 (이번 배포가 만든 것만)

```sh
deploy/remove.sh
```
`portfolio-next` 컨테이너, `portfolio-next:latest` 이미지, `~/docker/portfolio-next/` 폴더를 이름으로 지정해 지운다.
`docker system prune`은 쓰지 않는다. (compose가 만든 `portfolio-next_default` 네트워크는 `docker network rm portfolio-next_default`로 지운다.)

---

## 공개 전환 (선택지 A: portfolio.gridy.kr 를 새 사이트로 교체)

**의뢰인이 서버에서 직접 실행한다** (sudo 비밀번호 필요). 작업자는 sudo가 없어 하지 않았다.
DNS와 인증서는 이미 있으므로(`/etc/letsencrypt/live/portfolio.gridy.kr/`) nginx 한 줄 교체와 reload면 끝난다.
옛 `portfolio-web` 컨테이너는 되돌릴 때 필요하니 **그대로 둔다**.

### 0. 먼저 최신 커밋으로 다시 배포 (이 컴퓨터에서)
사이트 수정이 끝나고 커밋한 뒤:
```sh
deploy/deploy.sh
```
`완료.` 와 `HTTP 200`이 나오는지 본다.

### 1. 서버에 접속
```sh
ssh -o IdentitiesOnly=yes -i ~/.ssh/gridy_server_ed25519 reality023@gridy.kr
```

### 2. 바뀔 곳 확인
파일: `/etc/nginx/sites-available/default` (`sites-enabled/default`가 이 파일을 가리킨다).
같은 파일에 api/gridy.kr/dev/registry/minio/storage 등 다른 사이트 설정이 있다. **`portfolio.gridy.kr` 블록의 5번째 줄 하나**만 바꾼다. 현재 내용(1~10행):
```nginx
server {
	server_name portfolio.gridy.kr;

	location / {
		proxy_pass http://127.0.0.1:9000;        # <- 5행: 이 줄을 교체
		proxy_set_header Host $host;
	        proxy_set_header X-Real-IP $remote_addr;
        	proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
	        proxy_set_header X-Forwarded-Proto $scheme;
	}
```
바뀔 줄을 미리 출력해 본다(파일은 안 바뀐다). **딱 한 줄(5행)만 나와야 한다**:
```sh
sudo sed -n '/server_name portfolio\.gridy\.kr;/,/^}/ { /proxy_pass http:\/\/127.0.0.1:9000;/ p }' /etc/nginx/sites-available/default
```
변경 결과를 미리 본다(diff, 파일 안 바뀜). 아래와 같이 5행만 `5c5,7`로 나와야 한다:
```sh
sed '/server_name portfolio\.gridy\.kr;/,/^}/ s|proxy_pass http://127.0.0.1:9000;|proxy_pass http://127.0.0.1:3100;\n\t\tproxy_http_version 1.1;\n\t\tproxy_set_header Connection "";|' /etc/nginx/sites-available/default | diff /etc/nginx/sites-available/default -
```
```
5c5,7
<               proxy_pass http://127.0.0.1:9000;
---
>               proxy_pass http://127.0.0.1:3100;
>               proxy_http_version 1.1;
>               proxy_set_header Connection "";
```
(이 diff는 2026-11-29에 실제 서버 파일에 대해 돌려 확인했다. 파일에 다른 `127.0.0.1:9000`은 없다.)

### 3. 백업 → 적용 → 검사 → reload
```sh
sudo cp -a /etc/nginx/sites-available/default /etc/nginx/sites-available/default.bak.$(date +%Y%m%d-%H%M)
sudo sed -i '/server_name portfolio\.gridy\.kr;/,/^}/ s|proxy_pass http://127.0.0.1:9000;|proxy_pass http://127.0.0.1:3100;\n\t\tproxy_http_version 1.1;\n\t\tproxy_set_header Connection "";|' /etc/nginx/sites-available/default
sudo nginx -t && sudo systemctl reload nginx
```
`nginx -t`가 실패하면 reload는 실행되지 않는다. 그때는 아래 "되돌리기"를 실행한다.

### 4. 전환 확인
```sh
curl -s -o /dev/null -w 'HTTP %{http_code}\n' https://portfolio.gridy.kr/
curl -s https://portfolio.gridy.kr/ | grep -o '<title>[^<]*</title>'          # 새 사이트: 박수봉 · 풀스택 개발자 (옛 사이트: 박수봉 | Frontend Developer Portfolio)
curl -s https://portfolio.gridy.kr/projects/dearmyhome | grep -o '<title>[^<]*</title>'   # DearMyHome · 박수봉
```

### 5. 되돌리기
```sh
ls /etc/nginx/sites-available/default.bak.*     # 방금 만든 백업 이름 확인
sudo cp -a /etc/nginx/sites-available/default.bak.<방금_만든_날짜시각> /etc/nginx/sites-available/default
sudo nginx -t && sudo systemctl reload nginx
```
옛 사이트(`portfolio-web`, 127.0.0.1:9000)가 그대로 떠 있으므로 reload 즉시 옛 사이트로 돌아온다.

### 왜 이 3줄인가 (현재 블록이 Next.js에 맞는지 검토한 결과)
- `proxy_pass`: 9000(정적 nginx 컨테이너) → 3100(Next 서버).
- `proxy_http_version 1.1` + `Connection ""` **추가 권장**: nginx 1.18의 업스트림 기본값은 HTTP/1.0이라 요청마다 연결을 새로 맺고, Next의 스트리밍(chunked) 응답(부분 프리렌더 `◐` 경로)이 연결 종료 방식으로만 전달된다. 1.1로 하면 정상 스트리밍·keep-alive가 된다.
- 프록시 헤더(`Host`, `X-Real-IP`, `X-Forwarded-For/Proto`): 그대로 두면 된다. Next는 `Host`와 `X-Forwarded-Proto`를 쓰고, 이미 있다.
- 웹소켓: 프로덕션 `next start`는 필요 없다(HMR은 개발 서버 전용). 추가 안 함.
- 압축: Next가 자체 gzip 응답을 보내고 `Vary: Accept-Encoding`을 낸다. nginx는 `gzip on`이지만 이미 압축된 응답은 다시 압축하지 않으므로 변경 불필요.
- 캐시: Next가 정적 자산에 `Cache-Control`을 붙인다(`/_next/static/*`는 immutable). nginx에서 따로 `proxy_cache`를 쓰지 않으므로 변경 불필요.
- HTTPS(443)·인증서·80→443 리다이렉트 블록은 그대로 둔다.

---

## 선택지 B / 방화벽
- 새 서브도메인으로 열려면 `deploy/nginx/B-new-subdomain.conf` 상단 주석의 순서(DNS → nginx → certbot)를 따른다.
- 방화벽 포트 개방은 필요 없다(80/443은 이미 열려 있고 nginx가 받는다).

## 아직 정해지지 않은 것
- 커밋을 외부 저장소(GitHub, `registry.gridy.kr`)에 올려 배포하는 방식은 쓰지 않았다. 지금은 이 컴퓨터에서 직접 전송한다.
- 전환 시점(위 A 절차 실행 시기).
