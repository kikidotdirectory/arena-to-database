import { readdir, readFile } from "node:fs/promises";
import { Database } from "node:sqlite";

const MIGRATIONS_DIR = new URL("./migrations/", import.meta.url);

export async function openDb(path: string): Promise<Database> {
	const db = new Database(path);
	await migrate(db);
	return db;
}

async function migrate(db: Database) {
	const files = (await readdir(MIGRATIONS_DIR))
		.filter((f) => /^\d+_.+\.sql$/.test(f))
		.sort();

	const { user_version: current } = db
		.prepare("PRAGMA user_version")
		.get() as { user_version: number };

	for (const file of files) {
		const version = Number.parseInt(file, 10); // "001_init.sql" -> 1
		if (version <= current) continue;

		const sql = await readFile(new URL(file, MIGRATIONS_DIR), "utf8");
		db.exec("BEGIN");
		try {
			db.exec(sql);
			db.exec(`PRAGMA user_version = ${version}`);
			db.exec("COMMIT");
		} catch (err) {
			db.exec("ROLLBACK");
			throw new Error(`Migration ${file} failed`, { cause: err });
		}
	}
}
