// servidor.ts — local HTTP server, 127.0.0.1 only, zero dependencies.
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { planRide, DEMO_INPUT, type RideInput } from "./core.ts";
import { PAGINA } from "./pagina.ts";

export const PORT = 18050;

function sendJson(res: ServerResponse, status: number, value: unknown): void {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(value));
}

export function handle(req: IncomingMessage, res: ServerResponse): void {
  const url = req.url || "/";
  if (url === "/" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(PAGINA);
    return;
  }
  if (url === "/api/health") {
    sendJson(res, 200, { ok: true, agente: "ara1805", porta: PORT });
    return;
  }
  if (url === "/api/demo") {
    sendJson(res, 200, planRide(DEMO_INPUT));
    return;
  }
  if (url === "/api/plan") {
    if (req.method !== "POST") {
      sendJson(res, 405, { error: "POST only" });
      return;
    }
    let body = "";
    req.on("data", (chunk) => { body += chunk; });
    req.on("end", () => {
      try {
        const input = JSON.parse(body) as RideInput;
        sendJson(res, 200, planRide(input));
      } catch (err) {
        sendJson(res, 400, { error: err instanceof Error ? err.message : "invalid input" });
      }
    });
    return;
  }
  sendJson(res, 404, { error: "not found" });
}

export function serve(): void {
  const server = createServer(handle);
  server.listen(PORT, "127.0.0.1", () => {
    console.log(`ara1805 Bike Commute Planner at http://127.0.0.1:${PORT}`);
  });
}
