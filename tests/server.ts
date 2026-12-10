import { spawn } from "node:child_process";
import { once } from "node:events";
import type { TestProject } from "vitest/node";

const PORT = 3100;
const BASE_URL = `http://localhost:${PORT}`;

declare module "vitest" {
  export interface ProvidedContext {
    baseUrl: string;
  }
}

async function waitForServer(timeoutMs = 30_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      await fetch(BASE_URL);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }
  throw new Error(`Server did not start on ${BASE_URL}`);
}

export default async function setup(project: TestProject) {
  const server = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "-p", String(PORT)],
    { stdio: "inherit" },
  );

  await waitForServer();
  project.provide("baseUrl", BASE_URL);

  return async () => {
    server.kill("SIGTERM");
    await once(server, "exit");
  };
}
