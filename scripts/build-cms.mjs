// Sestavení na Cloudflare. Editor TinaCMS (/admin) ukládá do větve main, tedy
// na ostrý web. V testovací větvi se proto vůbec nesestaví.
import { execSync } from "node:child_process";

const branch = process.env.WORKERS_CI_BRANCH || process.env.CF_PAGES_BRANCH || "main";
const run = (cmd) => execSync(cmd, { stdio: "inherit" });

if (branch === "main") run("npx tinacms build");
else console.log(`Větev ${branch}: testovací sestavení bez editoru.`);
run("npx astro build");
