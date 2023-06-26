FROM ubuntu:latest

RUN apt update && apt install -y nano curl wget software-properties-common sudo nodejs npm
RUN add-apt-repository ppa:savoury1/chromium
RUN apt update && apt install -y chromium-browser

USER root
WORKDIR "/home/node"

COPY . .

RUN npm install --no-package-lock

EXPOSE 3000

ENV CACHE_MAXSIZE=1000
ENV CACHE_TTL=86400

CMD ["node", "server.js"]
