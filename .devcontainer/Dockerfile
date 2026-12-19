FROM docker.io/library/node:26.15.0-trixie-slim@sha256:d1bc497dd8ceb2b022365a924f667bca16d1cfe64079911ede70f426a8346818
ENV LANG=C.UTF-8
RUN apt-get update \
 && apt-get install -y --no-install-recommends ca-certificates git less \
 && rm -rf /var/lib/apt/lists/*
COPY pnpm/package.json pnpm/package-lock.json /opt/pnpm/
RUN npm ci --prefix /opt/pnpm --ignore-scripts --omit=dev \
 && npm rebuild --prefix /opt/pnpm pnpm
ENV PATH="/opt/pnpm/node_modules/.bin:${PATH}"
USER node
