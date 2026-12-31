import Fastify from "fastify";
export function createApi(extensions: () => Promise<string[]>) {
  const api = Fastify();
  api.get("/api/health", async (_, reply) => {
    try {
      const names = await extensions();
      if (!["timescaledb", "postgis"].every((name) => names.includes(name))) {
        return reply.code(503).send({ database: "missing extensions" });
      }
      return { database: "ready" };
    } catch {
      return reply.code(503).send({ database: "offline" });
    }
  });
  return api;
}
