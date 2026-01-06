
// #!/usr/bin / env node
import { Command } from "commander";
import { init } from "./commands/init";
import { add } from "./commands/add";

const program = new Command();

program
    .name("weird-ui")
    .description("CLI to add components to your project")
    .version("0.0.1");

program
    .command("init")
    .description("Initialize dependencies and utils")
    .action(init);

program
    .command("add")
    .argument("<component>", "the component to add")
    .description("Add a component to your project")
    .action(add);

program.parse();
