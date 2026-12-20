CREATE TABLE IF NOT EXISTS bookmarks (
  id             INTEGER PRIMARY KEY,
  url            TEXT NOT NULL,
  url_normalized TEXT NOT NULL,
  title          TEXT,
  updated_at     INTEGER NOT NULL,
  deleted_at     INTEGER,
	remote_id      TEXT UNIQUE
);
