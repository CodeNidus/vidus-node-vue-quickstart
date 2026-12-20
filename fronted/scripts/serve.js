// Starts the dev server against the hosted (prod) or the local Vidus services.
//   node scripts/serve.js prod    the hosted services (VUE_APP_ENV=production)
//   node scripts/serve.js local   services on this machine (VUE_APP_ENV=local)
// Works the same in Git Bash, PowerShell and cmd. The value set here wins over
// VUE_APP_ENV in .env files, because Vue CLI never overrides a variable that
// is already set.
const TARGETS = { prod: "production", local: "local" };
const target = process.argv[2];

if (!TARGETS[target]) {
  console.error("Usage: node scripts/serve.js <prod|local>");
  process.exit(1);
}

process.env.VUE_APP_ENV = TARGETS[target];
process.argv = [
  process.argv[0],
  "vue-cli-service",
  "serve",
  ...process.argv.slice(3),
];
require("@vue/cli-service/bin/vue-cli-service.js");
