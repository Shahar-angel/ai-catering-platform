import { defineRailway, github, preserve, project, service } from "railway/iac";

const REPO = "Shahar-angel/ai-catering-platform";

export default defineRailway((ctx) => {
  // production deploys main, dev deploys dev; checkSuites waits for GitHub Actions to pass.
  const source = github(REPO, {
    branch: ctx.isEnvironment("production") ? "main" : "dev",
    checkSuites: true,
  });

  const backend = service("backend", {
    source,
    build: { builder: "DOCKERFILE", dockerfilePath: "Dockerfile" },
    healthcheck: "/health",
    env: {
      APP_ENV: ctx.isEnvironment("production") ? "production" : "development",
      PORT: "8000",
      // Set per environment with `railway variable set`; never in source.
      SUPABASE_URL: preserve(),
      SUPABASE_PUBLISHABLE_KEY: preserve(),
    },
  });

  const frontend = service("frontend", {
    source,
    build: { builder: "DOCKERFILE", dockerfilePath: "Dockerfile.frontend" },
    healthcheck: "/",
    env: {
      PORT: "8080",
      BACKEND_URL: "http://${{backend.RAILWAY_PRIVATE_DOMAIN}}:8000",
    },
  });

  return project("ai-catering-platform", { resources: [backend, frontend] });
});
