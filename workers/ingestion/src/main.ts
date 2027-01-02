import { retrieve } from "./todmorden.js";
try {
  const observation = await retrieve();
  if (observation.quality === null)
    console.error("EA supplied no quality flag for this observation.");
  console.log(JSON.stringify(observation, null, 2));
} catch (error) {
  console.error(
    "Todmorden retrieval failed:",
    error instanceof Error ? error.message : String(error),
  );
  process.exitCode = 1;
}
