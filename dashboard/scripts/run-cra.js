const { spawn } = require("child_process");

const command = process.argv[2];
const args = process.argv.slice(3);

if (!command) {
  console.error("Usage: node scripts/run-cra.js <start|build|test>");
  process.exit(1);
}

const major = Number(process.versions.node.split(".")[0]);
const env = { ...process.env };

if (major >= 25 && !(env.NODE_OPTIONS || "").includes("--no-webstorage")) {
  env.NODE_OPTIONS = `${env.NODE_OPTIONS ? `${env.NODE_OPTIONS} ` : ""}--no-webstorage`;
}

const scriptPath = require.resolve(`react-scripts/scripts/${command}`);
const child = spawn(process.execPath, [scriptPath, ...args], {
  stdio: "inherit",
  env,
});

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 0);
});
