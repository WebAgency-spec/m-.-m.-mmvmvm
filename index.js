const http = require("node:http");

const RESET = "\x1b[0m";
const CLEAR = "\x1b[2J\x1b[H";
const CYAN = "\x1b[96m";
const GREEN = "\x1b[92m";
const MAGENTA = "\x1b[95m";
const YELLOW = "\x1b[93m";
const DIM = "\x1b[2m";

const parrot = [
String.raw`  .   .
 (o<  __
 /) )/
 / /_
`,
String.raw`   .   .
 __  >o)
  \( (
  _/ /
`,
String.raw`  .   .
 (o<  __
 /) )/
 / /_
`,
String.raw`   .   .
 __  >o)
  \( (
  _/ /
`
];

const cat = [
String.raw` /\_/\\\\
( o.o )
 > ^ <
`,
String.raw` /\_/\\\\
( -.- )
 > ^ <
`
];

const ghost = [
String.raw` .-.
(o o)
| O \\
 \\   \\
  \`~~~'
`,
String.raw` .-.
(- -)
| O \\
 \\   \\
  \`~~~'
`
];

const heart = [
String.raw`  .:::.   .:::.
 :::::::.:::::::
 ':::::::::::::'
   ':::::::::'
     ':::::'
       ':'
`,
String.raw`    .:::. .:::.
  :::::::::::::::
  ':::::::::::::'
    ':::::::::'
      ':::::'
        ':'
`
];

function matrixFrame() {
  const chars = "01アイウエオカキクケコ";
  return Array.from({ length: 12 }, () =>
    Array.from({ length: 42 }, () => chars[Math.floor(Math.random() * chars.length)]).join("")
  ).join("\n");
}

const animations = {
  parrot: { frames: parrot, color: GREEN, title: "ASCII.WORLD // PARTY PARROT", speed: 180 },
  cat: { frames: cat, color: CYAN, title: "ASCII.WORLD // TERMINAL CAT", speed: 450 },
  ghost: { frames: ghost, color: MAGENTA, title: "ASCII.WORLD // FRIENDLY GHOST", speed: 350 },
  heart: { frames: heart, color: "\x1b[91m", title: "ASCII.WORLD // HEARTBEAT", speed: 500 },
  matrix: { frames: null, color: GREEN, title: "ASCII.WORLD // MATRIX", speed: 100 }
};

function help() {
  return [
    "",
    "  ASCII.WORLD",
    "  Tiny terminal creatures. Big terminal energy.",
    "",
    "  Usage: curl https://YOUR-RENDER-URL/parrot",
    "",
    "  Animations:",
    "    /parrot   Dancing party parrot",
    "    /cat      Terminal cat",
    "    /ghost    Friendly ghost",
    "    /heart    Beating ASCII heart",
    "    /matrix   Falling characters",
    "    /help     This page",
    "",
    "  Press Ctrl+C to stop an animation.",
    ""
  ].join("\n");
}

const server = http.createServer((req, res) => {
  const path = new URL(req.url, "http://localhost").pathname.toLowerCase();

  if (path === "/" || path === "/help") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end(help());
    return;
  }

  const animation = animations[path.slice(1)];
  if (!animation) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Unknown animation. Try /help\n");
    return;
  }

  res.writeHead(200, {
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "no-cache, no-transform",
    "X-Accel-Buffering": "no",
    "Connection": "keep-alive"
  });
  res.flushHeaders();

  let frame = 0;
  let closed = false;

  const draw = () => {
    if (closed || res.destroyed) return;
    const picture = animation.frames
      ? animation.frames[frame % animation.frames.length]
      : matrixFrame();

    res.write(CLEAR);
    res.write(animation.color + animation.title + RESET + "\n\n");
    res.write(picture + "\n");
    res.write(DIM + "\n  ASCII.WORLD  |  github.com/WebAgency-spec/m-.-m.-mmvmvm" + RESET);
    frame++;
  };

  draw();
  const timer = setInterval(draw, animation.speed);

  const stop = () => {
    if (closed) return;
    closed = true;
    clearInterval(timer);
  };

  req.on("aborted", stop);
  res.on("close", stop);
  res.on("error", stop);
});

const PORT = Number(process.env.PORT) || 8080;
server.listen(PORT, "0.0.0.0", () => {
  console.log("ASCII.WORLD listening on port " + PORT);
});