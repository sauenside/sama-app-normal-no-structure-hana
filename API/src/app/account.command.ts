import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";
import { NestFactory } from "@nestjs/core";
import { prettifyError, ZodError } from "zod";
import { AccountService } from "@/modules/auth";
import { AppModule } from "./app.module";

const HELP = "npm run account create|password|disable|enable name";

// То, что набирают, на экран не выводится
const SILENT = new Writable({ write: (_chunk, _encoding, done) => done() });

// Пароль спрашиваем отдельно, а не аргументом: аргументы остаются в истории терминала
const askPassword = async () => {
  const terminal = createInterface({ input: process.stdin, output: SILENT, terminal: process.stdin.isTTY });
  process.stdout.write("password: ");
  const password = await terminal.question("");
  terminal.close();
  process.stdout.write("\n");
  return password;
};

const ACTIONS: Partial<Record<string, (accounts: AccountService, name: string) => Promise<void>>> = {
  create: async (accounts, name) => accounts.create(name, await askPassword()),
  password: async (accounts, name) => accounts.setPassword(name, await askPassword()),
  disable: (accounts, name) => accounts.setActive(name, false),
  enable: (accounts, name) => accounts.setActive(name, true),
};

const run = async () => {
  const [action = "", name] = process.argv.slice(2);
  const perform = ACTIONS[action];
  if (!perform || !name) throw new Error(HELP);

  const app = await NestFactory.createApplicationContext(AppModule, { logger: ["error"] });
  try {
    await perform(app.get(AccountService), name);
    console.log(`done: ${action} ${name}`);
  } finally {
    await app.close();
  }
};

const toMessage = (error: unknown) => {
  if (error instanceof ZodError) return prettifyError(error);
  return error instanceof Error ? error.message : String(error);
};

run().catch((error: unknown) => {
  console.error(toMessage(error));
  process.exitCode = 1;
});
