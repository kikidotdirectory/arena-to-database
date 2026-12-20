declare module "node:sqlite" {
	const Database: typeof DatabaseSync;
	type Database = DatabaseSync;
	const Statement: typeof StatementSync;
	type Statement = StatementSync;
}
