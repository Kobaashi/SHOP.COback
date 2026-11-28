# --- Stage 1: Builder ---
FROM node:24-slim AS builder

WORKDIR /app

# Залежності для Prisma та OpenSSL у тонкому образі Debian
RUN apt-get update -y && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

COPY package*.json ./
RUN npm ci

COPY . .
RUN npx prisma generate
RUN npm run build


# --- Stage 2: Runner ---
FROM node:24-slim AS runner

WORKDIR /app

ENV NODE_ENV=production

RUN apt-get update -y && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

COPY package*.json ./
RUN npm ci --omit=dev

# Копіюємо згенерований Prisma Client, конфіг і зібраний код
COPY --from=builder /app/src/generated ./src/generateda
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/prisma7.config.ts ./
COPY --from=builder /app/dist ./dist

EXPOSE 3001

CMD ["node", "dist/main"]