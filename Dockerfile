FROM node:22-alpine

WORKDIR /app

# Copy application files (zero external npm dependencies required)
COPY package.json server.js ./
COPY lib ./lib
COPY public ./public
COPY data/.gitkeep ./data/.gitkeep

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3000

RUN chown -R node:node /app
USER node

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/api/health || exit 1

CMD ["node", "server.js"]
