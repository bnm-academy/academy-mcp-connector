// Architecture & Built Environment Academy — remote MCP connector (Cloudflare Worker).
// Streamable HTTP transport, stateless: every POST is answered with a single JSON
// response and nothing is stored between requests. No sign-in is required because
// the tools only transform the arguments they are given.

import { TOOLS } from "./tools.js";
import { HANDLERS, RELEASE, ToolError } from "./handlers.js";

const SERVER_INFO = { name: "architecture-built-environment-academy", title: "Architecture & Built Environment Academy", version: RELEASE };
const SUPPORTED_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
const MAX_BODY_BYTES = 256 * 1024;
const INSTRUCTIONS =
  "Specialist toolset for architecture, built environment, BIM, Revit, construction management and academic institutions. " +
  "Tools generate checklists, plans and arithmetic checks from user-supplied information. They do not connect to Revit, " +
  "Autodesk Construction Cloud, ERP, regulatory portals or live project files. Always verify jurisdiction, edition, " +
  "project scope and professional sign-off requirements. Do not send personal, student or confidential client data.";

const TOOL_BY_NAME = Object.fromEntries(TOOLS.map((t) => [t.name, t]));

const BASE_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id",
  "X-Content-Type-Options": "nosniff",
  "Cache-Control": "no-store",
};

function json(body, status = 200, extra = {}) {
  return new Response(JSON.stringify(body), { status, headers: { ...BASE_HEADERS, "Content-Type": "application/json", ...extra } });
}

function rpcError(id, code, message) {
  return { jsonrpc: "2.0", id: id ?? null, error: { code, message } };
}

function typeOk(value, schema) {
  if (!schema) return true;
  if (schema.anyOf) return schema.anyOf.some((s) => typeOk(value, s));
  switch (schema.type) {
    case "string": return typeof value === "string";
    case "number": return typeof value === "number" && Number.isFinite(value);
    case "integer": return Number.isInteger(value);
    case "boolean": return typeof value === "boolean";
    case "null": return value === null;
    case "object": return value !== null && typeof value === "object" && !Array.isArray(value);
    case "array":
      return Array.isArray(value) && (!schema.items || value.every((v) => typeOk(v, schema.items)));
    default: return true;
  }
}

function validateArgs(tool, args) {
  const schema = tool.inputSchema || {};
  if (args === undefined || args === null) args = {};
  if (typeof args !== "object" || Array.isArray(args)) return { error: "arguments must be an object" };
  const problems = [];
  for (const key of schema.required || []) if (!(key in args)) problems.push(`${key}: field required`);
  for (const [key, value] of Object.entries(args)) {
    const prop = (schema.properties || {})[key];
    if (prop && !typeOk(value, prop)) problems.push(`${key}: wrong type`);
  }
  return problems.length ? { error: `${problems.length} validation error(s): ${problems.join("; ")}` } : { args };
}

function callTool(params) {
  const name = params?.name;
  const tool = TOOL_BY_NAME[name];
  if (!tool) return { rpcError: [-32602, `Unknown tool: ${name}`] };
  const checked = validateArgs(tool, params.arguments);
  const fail = (msg) => ({ result: { content: [{ type: "text", text: `Error executing tool ${name}: ${msg}` }], isError: true } });
  if (checked.error) return fail(checked.error);
  try {
    const out = HANDLERS[name](checked.args);
    return { result: { content: [{ type: "text", text: JSON.stringify(out, null, 2) }], structuredContent: out, isError: false } };
  } catch (e) {
    if (e instanceof ToolError) return fail(e.message);
    return fail("internal error while processing the arguments");
  }
}

function handleMessage(msg) {
  if (!msg || typeof msg !== "object" || msg.jsonrpc !== "2.0") return rpcError(msg?.id, -32600, "Invalid Request");
  const isNotification = !("id" in msg);
  if (isNotification || !msg.method) return null; // notifications and client responses need no reply
  const { id, method, params } = msg;
  switch (method) {
    case "initialize": {
      const requested = params?.protocolVersion;
      const protocolVersion = SUPPORTED_VERSIONS.includes(requested) ? requested : SUPPORTED_VERSIONS[0];
      return { jsonrpc: "2.0", id, result: { protocolVersion, capabilities: { tools: { listChanged: false } }, serverInfo: SERVER_INFO, instructions: INSTRUCTIONS } };
    }
    case "ping":
      return { jsonrpc: "2.0", id, result: {} };
    case "tools/list":
      return { jsonrpc: "2.0", id, result: { tools: TOOLS } };
    case "tools/call": {
      const r = callTool(params);
      return r.rpcError ? rpcError(id, r.rpcError[0], r.rpcError[1]) : { jsonrpc: "2.0", id, result: r.result };
    }
    default:
      return rpcError(id, -32601, `Method not found: ${method}`);
  }
}

async function handleMcp(request) {
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: BASE_HEADERS });
  if (request.method !== "POST") return json(rpcError(null, -32000, "Method not allowed: this server is stateless and only accepts POST."), 405, { Allow: "POST, OPTIONS" });
  const ctype = request.headers.get("Content-Type") || "";
  if (!ctype.toLowerCase().includes("application/json")) return json(rpcError(null, -32700, "Content-Type must be application/json"), 415);
  const declared = Number(request.headers.get("Content-Length") || 0);
  if (declared > MAX_BODY_BYTES) return json(rpcError(null, -32600, "Request body too large"), 413);
  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) return json(rpcError(null, -32600, "Request body too large"), 413);
  let body;
  try { body = JSON.parse(text); } catch { return json(rpcError(null, -32700, "Parse error"), 400); }
  if (Array.isArray(body)) {
    if (body.length === 0 || body.length > 20) return json(rpcError(null, -32600, "Invalid Request"), 400);
    const replies = body.map(handleMessage).filter(Boolean);
    return replies.length ? json(replies) : new Response(null, { status: 202, headers: BASE_HEADERS });
  }
  const reply = handleMessage(body);
  return reply ? json(reply) : new Response(null, { status: 202, headers: BASE_HEADERS });
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/mcp" || url.pathname === "/mcp/") return handleMcp(request);
    if (url.pathname === "/" && request.method === "GET") {
      return new Response(
        `Architecture & Built Environment Academy — MCP connector ${RELEASE}\n` +
        "Published by BNM. Not affiliated with or endorsed by Anthropic, Autodesk or any regulator.\n" +
        "MCP endpoint: /mcp (Streamable HTTP, no sign-in). Stateless: nothing you send is stored.\n",
        { headers: { ...BASE_HEADERS, "Content-Type": "text/plain; charset=utf-8" } });
    }
    return new Response("Not found\n", { status: 404, headers: { ...BASE_HEADERS, "Content-Type": "text/plain" } });
  },
};
