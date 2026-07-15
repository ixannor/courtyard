const si = require("systeminformation");
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const Docker = require("dockerode");

const app = express();

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

const docker = new Docker({
  socketPath: "/var/run/docker.sock",
});

app.get("/", (req, res) => {
  res.send("Castle Scribe Online");
});

io.on("connection", (socket) => {
  console.log("A visitor entered the castle.");
});

setInterval(async () => {
  const load = await si.currentLoad();

  const mem = await si.mem();

  const disk = await si.fsSize();

  const time = await si.time();
  const containers = await docker.listContainers({ all: true });

  const running = containers.filter((c) => c.State === "running").length;

  const stopped = containers.length - running;

  io.emit("system:update", {
    cpu: load.currentLoad.toFixed(1),

    ramUsed: (mem.used / 1024 / 1024 / 1024).toFixed(1),

    ramTotal: (mem.total / 1024 / 1024 / 1024).toFixed(1),

    diskUsed: (disk[0].used / 1024 / 1024 / 1024).toFixed(1),

    diskTotal: (disk[0].size / 1024 / 1024 / 1024).toFixed(1),

    uptime: time.uptime,
    dockerRunning: running,

    dockerStopped: stopped
  });
}, 1000);

server.listen(5000, () => {
  console.log("Scribe listening on port 5000");
});
