import * as nextEnv from "@next/env";
import { resolve } from "node:path";

let localEnvironmentLoaded = false;

export function loadLocalServerEnvironment() {
  if (localEnvironmentLoaded || process.env.OPENAI_API_KEY) return;

  const repositoryRoot = resolve(process.cwd(), "../..");
  nextEnv.loadEnvConfig(repositoryRoot);
  localEnvironmentLoaded = true;
}
