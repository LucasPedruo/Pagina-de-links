# ---- Build stage ----
FROM node:22-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

# ---- Runtime stage ----
FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=4000

# The Angular SSR bundle is self-contained; only dist/ is needed at runtime
COPY --from=builder /app/dist ./dist

USER node
EXPOSE 4000

# Any HTTP response means the server is alive; SSR host validation may
# legitimately return 400 for localhost probes
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD node -e "fetch('http://localhost:4000/').then(r => process.exit(r.status < 500 ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "dist/Mereum/server/server.mjs"]
