# portfolio-next: Next.js 정적 프리렌더 사이트를 `next start`로 서비스한다.
FROM node:24-bookworm-slim
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    CI=1
RUN corepack enable
WORKDIR /app

# 의존성 레이어(package.json/lock이 같으면 캐시 재사용)
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN corepack install && pnpm install --frozen-lockfile --prod=false

COPY . .
RUN pnpm build

EXPOSE 3000
CMD ["pnpm", "exec", "next", "start", "-H", "0.0.0.0", "-p", "3000"]
