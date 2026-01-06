
import fs from "fs-extra";
import path from "path";
import chalk from "chalk";
import { SIMPLE_COMPONENTS } from "../registry";

export async function add(componentName: string) {
    const componentContent = SIMPLE_COMPONENTS[componentName];

    if (!componentContent) {
        console.error(chalk.red(`Component "${componentName}" not found.`));
        console.log(chalk.yellow("Available components:"), Object.keys(SIMPLE_COMPONENTS).join(", "));
        process.exit(1);
    }

    console.log(chalk.blue(`Installing ${componentName}...`));

    // Determine target directory: src/components/ui (shadcn style) or src/components (simple)
    // Let's use src/components to match our simple structure
    const targetDir = path.join(process.cwd(), "src", "components", componentName);
    await fs.ensureDir(targetDir);

    // Capitalize filename
    const fileName = componentName.charAt(0).toUpperCase() + componentName.slice(1) + ".tsx";
    const targetPath = path.join(targetDir, fileName);

    if (fs.existsSync(targetPath)) {
        console.log(chalk.yellow(`${fileName} already exists.`));
        // Could ask to overwrite, for now just skip
        return;
    }

    await fs.writeFile(targetPath, componentContent);
    console.log(chalk.green(`Created ${targetPath}`));
}
