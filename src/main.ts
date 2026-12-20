import { createArena } from "@aredotna/sdk";
import { Command } from "@commander-js/extra-typings";
import { randomUUID } from "crypto";
import readline from "node:readline";
import readlinePromises from "node:readline/promises";
import { styleText } from "node:util";

const channelId = "long-list-d6ryluhvgce";

const program = new Command();

function readKey(): Promise<readline.Key> {
	return new Promise((resolve) => {
		process.stdin.once("keypress", (_str, key) => resolve(key));
	});
}

program
	.name("inbox");

program
	.command("sync")
	.action(async () => {
		readline.emitKeypressEvents(process.stdin);
		if (process.stdin.isTTY) process.stdin.setRawMode(true);
		process.stdin.resume();

		const arena = createArena();
		const pages = arena.channels.paginateContents(channelId, { per: 24 });

		const firstPage = await pages.next();
		if (!firstPage.done) {
			for (let i = 0; i < firstPage.value.data.length; i++) {
				const item = firstPage.value.data[i];
				if (item.type == "Channel") continue;

				let resolved = false;
				const values = {
					id: randomUUID(),
					title: item.title,
					author: null,
					arenaId: item.id,
					read: false,
					source: item.source?.url,
					added: item.created_at,
					updated: Temporal.Now.instant().round("second"),
					notes: null,
				};

				while (!resolved) {
					process.stdout.write("\n\n\n\n");
					readline.moveCursor(process.stdout, 0, -4);

					console.log(` title:  ${values.title}`);
					console.log(` author: ${values.author}`);
					console.log(` source: ${values.source}`);
					console.log(` read:   ${
						values.read
							? styleText("green", "(x)")
							: styleText("dim", "( )")
					}`);

					const key = await readKey();
					if (key.ctrl && key.name === "c") process.exit(130); // raw mode turns off the default Ctrl+C
					switch (key.name) {
						case "a":
							console.log("accepted");
							resolved = true;
							break;

						case "n":
							readline.moveCursor(process.stdout, 0, -4);
							readline.clearScreenDown(process.stdout);
							break;

						default:
							break;
					}
				}
			}
		}

		if (process.stdin.isTTY) process.stdin.setRawMode(false);
		process.stdin.pause();
	});

program.parseAsync();
