#!/usr/bin/env node
var prerender = require('./lib');
const { fork, spawn } = require('child_process');
const options = {
  slient:true,
  detached:true,
  stdio: 'ignore'
};


child = spawn('/usr/bin/chromium-browser', ['--disable-web-security', '--no-sandbox', '--headless', '--disable-gpu', '--remote-debugging-port=9222', '--hide-scrollbars', '--disable-dev-shm-usage'], options);
child.unref();
child.disconnect();



var server = prerender({
    chromeLocation: '/usr/bin/chromium-browser',
    logRequests: true,
    chromeFlags: ['--disable-web-security', '--no-sandbox', '--headless', '--disable-gpu', '--remote-debugging-port=9222', '--hide-scrollbars', '--disable-dev-shm-usage']
});

server.use(prerender.sendPrerenderHeader());
server.use(prerender.blockResources());
server.use(prerender.removeScriptTags());
server.use(prerender.httpHeaders());
server.use(require('prerender-memory-cache'))

server.start();