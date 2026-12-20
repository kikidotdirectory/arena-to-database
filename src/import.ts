import { createArena } from "@aredotna/sdk";
import { openDb } from "./db.js";

const db = await openDb("./inbox.sqlite");
const channelId = "long-list-d6ryluhvgce";

const arena = createArena()

const upsert = db.prepare(`
        INSERT INTO bookmarks (remote_id, url, url_normalized, title, updated_at)
        VALUES (?, ?, ?, ?, ?)
        ON CONFLICT (remote_id) DO UPDATE SET
                url            = excluded.url,
                url_normalized = excluded.url_normalized,
                title          = excluded.title,
                updated_at     = excluded.updated_at,
                deleted_at     = NULL
`);

// TODO: fetch blocks from channelId via createArena(...) and call:
// upsert.run(String(block.id), url, normalize(url), block.title, Date.now());

console.log(db.prepare("SELECT * FROM bookmarks ORDER BY updated_at DESC").all());

db.close();
