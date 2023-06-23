FROM node:18-alpine

RUN apk update
RUN apk add --update-cache curl wget nano chromium

ENV CACHE_MAXSIZE=1000
ENV CACHE_TTL=6000

ENV CHROME_BIN=/usr/bin/chromium-browser
ENV CHROME_PATH=/usr/lib/chromium/


USER node
WORKDIR "/home/node"

COPY ./package.json .
COPY ./server.js .

RUN npm install --no-package-lock

EXPOSE 3000

CMD ["node", "server.js"]