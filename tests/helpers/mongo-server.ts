import { spawn, type ChildProcess } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { createConnection, createServer } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import mongoose from "mongoose";

const STARTUP_TIMEOUT_MS = 60_000;
const DISCONNECT_TIMEOUT_MS = 3_000;

async function getFreePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.unref();
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      if (!address || typeof address === "string") {
        server.close(() => reject(new Error("Could not allocate a free TCP port.")));
        return;
      }

      const { port } = address;
      server.close(() => resolve(port));
    });
  });
}

async function waitForPort(port: number, child: ChildProcess): Promise<void> {
  const deadline = Date.now() + STARTUP_TIMEOUT_MS;

  while (Date.now() < deadline) {
    if (child.exitCode !== null || child.signalCode !== null) {
      throw new Error(
        `mongod exited before becoming ready (code=${child.exitCode}, signal=${child.signalCode}).`
      );
    }

    const connected = await new Promise<boolean>((resolve) => {
      const socket = createConnection({ host: "127.0.0.1", port });
      socket.setTimeout(500);
      socket.once("connect", () => {
        socket.destroy();
        resolve(true);
      });
      socket.once("timeout", () => {
        socket.destroy();
        resolve(false);
      });
      socket.once("error", () => {
        socket.destroy();
        resolve(false);
      });
    });

    if (connected) {
      return;
    }

    await new Promise((resolve) => setTimeout(resolve, 100));
  }

  throw new Error("Timed out waiting for temporary mongod to start.");
}

export interface TestMongoServer {
  uri: string;
  stop: () => Promise<void>;
}

export async function startTestMongoServer(): Promise<TestMongoServer> {
  const port = await getFreePort();
  const dbPath = mkdtempSync(join(tmpdir(), "portfolio-model-tests-"));
  const logPath = join(dbPath, "mongod.log");

  const child = spawn(
    "mongod",
    [
      "--dbpath",
      dbPath,
      "--port",
      String(port),
      "--bind_ip",
      "127.0.0.1",
      "--quiet",
      "--wiredTigerCacheSizeGB",
      "0.25",
      "--setParameter",
      "diagnosticDataCollectionEnabled=false",
      "--logpath",
      logPath,
    ],
    { stdio: "ignore" }
  );

  let stopped = false;

  const cleanupDir = () => {
    try {
      rmSync(dbPath, { recursive: true, force: true });
    } catch {
      return;
    }
  };

  const killOnExit = () => {
    if (child.exitCode === null && child.signalCode === null) {
      try {
        child.kill("SIGKILL");
      } catch {
        return;
      }
    }
    cleanupDir();
  };

  process.once("exit", killOnExit);

  const stop = async (): Promise<void> => {
    if (stopped) {
      return;
    }
    stopped = true;

    try {
      await Promise.race([
        mongoose.disconnect().catch(() => {}),
        new Promise<void>((resolve) => {
          setTimeout(resolve, DISCONNECT_TIMEOUT_MS).unref();
        }),
      ]);

      if (child.exitCode === null && child.signalCode === null) {
        const exited = new Promise<void>((resolve) => {
          child.once("exit", () => resolve());
        });

        child.kill("SIGKILL");
        await exited;
      }
    } finally {
      process.removeListener("exit", killOnExit);
      cleanupDir();
    }
  };

  const uri = `mongodb://127.0.0.1:${port}/model-validation-tests`;

  try {
    await new Promise<void>((resolve, reject) => {
      child.once("error", reject);
      child.once("spawn", () => resolve());
    });
    await waitForPort(port, child);
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 10_000 });
  } catch (error) {
    const log = existsSync(logPath)
      ? readFileSync(logPath, "utf8").slice(-4000)
      : "(no mongod log written)";
    await stop();
    throw new Error(`Failed to start test MongoDB: ${String(error)}\n${log}`);
  }

  return { uri, stop };
}
