import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from "@tanstack/react-query";
import { z } from "zod";
const client = new QueryClient();
const messages = {
  ready: "API online. Database ready. PostGIS and TimescaleDB are installed.",
  offline:
    "API online. Database offline. Run docker compose up -d db and check again.",
  "missing extensions":
    "API online. Check the PostGIS and TimescaleDB extensions in PostgreSQL.",
};
async function check() {
  const response = await fetch("/api/health", {
    signal: AbortSignal.timeout(6000),
  });
  const health = z
    .object({ database: z.enum(["ready", "offline", "missing extensions"]) })
    .parse(await response.json());
  return messages[health.database];
}
function Status() {
  const query = useQuery({
    queryKey: ["health"],
    queryFn: check,
    retry: false,
    refetchInterval: 10000,
  });
  return (
    <main>
      <header>Calder Flood</header>
      <h1>Local services</h1>
      <p role="status">
        {query.isError
          ? "API unavailable. Check the API terminal and retry."
          : (query.data ?? "Checking services…")}
      </p>
      <button onClick={() => void query.refetch()}>
        {query.isFetching ? "Checking…" : "Check again"}
      </button>
    </main>
  );
}
export function App() {
  return (
    <QueryClientProvider client={client}>
      <Status />
    </QueryClientProvider>
  );
}
