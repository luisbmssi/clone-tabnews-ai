import { spawn } from "node:child_process";
import { once } from "node:events";
import { createRequire } from "node:module";

const HOST = "127.0.0.1";
const START_TIMEOUT_MS = 30_000;

const nextBin = createRequire(import.meta.url).resolve("next/dist/bin/next");

// Sobe o build de produção antes dos testes e devolve a função que o desliga no fim.
export default async function setup(project) {
  // Chama o Next.js direto pelo Node, sem npm nem shell no meio: assim o kill()
  // encerra o próprio servidor, inclusive no Windows.
  // A porta 0 pede ao sistema uma porta livre, sem conflito com o `npm run dev`.
  const server = spawn(
    process.execPath,
    [nextBin, "start", "--hostname", HOST, "--port", "0"],
    {
      // O Vitest define NODE_ENV=test, que não vale para o servidor de produção.
      env: { ...process.env, NODE_ENV: "production" },
      stdio: ["ignore", "pipe", "pipe"],
    },
  );

  async function stopServer() {
    if (server.exitCode !== null || server.signalCode !== null) {
      return;
    }

    const exited = once(server, "exit");
    server.kill();
    await exited;
  }

  try {
    project.provide("baseUrl", await waitForBaseUrl(server));
  } catch (error) {
    await stopServer();
    throw error;
  }

  return stopServer;
}

// Espera o Next.js exibir o endereço em que está atendendo.
function waitForBaseUrl(server) {
  return new Promise((resolve, reject) => {
    let output = "";

    const fail = (reason) => {
      clearTimeout(timeout);
      reject(new Error(`${reason}\n${output}`));
    };

    const timeout = setTimeout(
      () => fail("O servidor demorou demais para subir."),
      START_TIMEOUT_MS,
    );

    const handleOutput = (chunk) => {
      output += chunk;
      const port = output.match(/Local:\s+http:\/\/[^\s:]+:(\d+)\s/)?.[1];

      if (port) {
        clearTimeout(timeout);
        resolve(`http://${HOST}:${port}`);
      }
    };

    server.stdout.on("data", handleOutput);
    server.stderr.on("data", handleOutput);
    server.once("error", (error) => fail(error.message));
    server.once("exit", () => fail("O servidor encerrou antes de subir."));
  });
}
