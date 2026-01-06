
import fs from "fs-extra";
import path from "path";
import chalk from "chalk";
import { UTILS } from "../registry";
import { execSync } from "child_process";

export async function init() {
    console.log(chalk.blue("Initializing configuration..."));

    // 1. Create utils folder and cn.ts
    const utilsDir = path.join(process.cwd(), "src", "utils");
    await fs.ensureDir(utilsDir);

    const cnPath = path.join(utilsDir, "cn.ts");
    if (fs.existsSync(cnPath)) {
        console.log(chalk.yellow("Utils file already exists, skipping..."));
    } else {
        await fs.writeFile(cnPath, UTILS.cn);
        console.log(chalk.green(`Created ${cnPath}`));
    }

    // 2. Install dependencies
    console.log(chalk.blue("Installing dependencies..."));
    try {
        execSync("npm install clsx tailwind-merge", { stdio: "inherit" });
        console.log(chalk.green("Dependencies installed."));
    } catch (error) {
        console.error(chalk.red("Failed to install dependencies."));
    }
}
