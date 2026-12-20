import { createArena } from "@aredotna/sdk";
import { randomUUID } from "crypto";

const channelId = "long-list-d6ryluhvgce";

export async function getChannelContents() {
	const arena = createArena();
	const pages = arena.channels.paginateContents(channelId, { per: 24 });

	const firstPage = await pages.next();
	if (!firstPage.done) {
		for (let i = 0; i < firstPage.value.data.length; i++) {
			const item = firstPage.value.data[i];
			if (item.type == "Channel") continue;

			const values = {
				id: randomUUID(),
				title: item.title,
				arenaId: item.id,
				source: item.source?.url,
				added: item.created_at,
				updated: Temporal.Now.instant().round("second"),
				notes: null,
			};

			console.log(`${i}: ${JSON.stringify(values, null, 2)}`);
		}
	}

	async function loadMore() {
		const nextPage = await pages.next();
		if (!nextPage.done) {
			console.log(nextPage.value.data);
		}
	}
}
