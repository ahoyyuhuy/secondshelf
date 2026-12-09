// Local JSON-RPC shim: gnokey (Go) does not honour the VM egress proxy,
// so forward its plain-HTTP RPC calls through Node fetch, which does.
import http from "node:http";

const upstream = process.env.GNO_RPC || "https://rpc.latest.testnets.gno.land:443";
const port = Number(process.env.PORT || 26659);

http.createServer(async (req, res) => {
  const chunks = [];
  for await (const c of req) chunks.push(c);
  try {
    const r = await fetch(upstream + req.url, {
      method: req.method,
      headers: { "content-type": "application/json" },
      body: req.method === "GET" ? undefined : Buffer.concat(chunks),
    });
    res.writeHead(r.status, { "content-type": "application/json" });
    res.end(Buffer.from(await r.arrayBuffer()));
  } catch (e) {
    res.writeHead(502, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: String(e) }));
  }
}).listen(port, "127.0.0.1", () => console.log(`rpc shim on 127.0.0.1:${port} -> ${upstream}`));
