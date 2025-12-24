import { WebSocketServer } from "ws";

const PORT = 8080;
const wss = new WebSocketServer({ port: PORT });
console.log("server run....");

function broadcast(obj) {
  const data = JSON.stringify(obj);
  for (let client of wss.clients) {
    if (client.readyState === client.OPEN) {
      client.send(data);
    }
  }
}

wss.on("connection", (ws) => {
  ws.name = null;
  ws.send(JSON.stringify({ type: "system", text: "send join first" }));
  ws.on("message", (raw) => {
    const str = raw.toString();
    let message;
    try {
      msg = JSON.parse(str);
    } catch (err) {
      ws.send(JSON.stringify({ type: "system", text: "bad json" }));
      return;
    }
  });
  if (!msg.type) {
    ws.send(JSON.stringify({ type: "system", text: "missing type" }));
    return;
  }
  if (msg.type === "join") {
    if (typeof msg.name !== "string" || msg.name.trim() === "") {
      ws.send(JSON.stringify({ type: "system", text: "join invalid" }));
      return;
    }
  }
});
