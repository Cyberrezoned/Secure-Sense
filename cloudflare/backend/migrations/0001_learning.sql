CREATE TABLE IF NOT EXISTS learner_progress (
  user_id TEXT PRIMARY KEY NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  data TEXT NOT NULL DEFAULT '{}'
    CHECK (json_valid(data))
    CHECK (length(CAST(data AS BLOB)) <= 65536),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
) STRICT;

CREATE TABLE IF NOT EXISTS project_submissions (
  id TEXT PRIMARY KEY NOT NULL DEFAULT (lower(hex(randomblob(16)))),
  user_id TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  email TEXT NOT NULL CHECK (length(email) <= 320),
  course TEXT NOT NULL CHECK (length(course) <= 80),
  link TEXT NOT NULL CHECK (substr(link, 1, 8) = 'https://' AND length(link) <= 500),
  notes TEXT CHECK (notes IS NULL OR length(notes) <= 4000),
  status TEXT NOT NULL DEFAULT 'submitted'
    CHECK (status IN ('submitted', 'passed', 'needs_work')),
  feedback TEXT CHECK (feedback IS NULL OR length(feedback) <= 4000),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  UNIQUE (user_id, course)
) STRICT;

CREATE INDEX IF NOT EXISTS project_submissions_created_at_idx
  ON project_submissions(created_at DESC);

CREATE TABLE IF NOT EXISTS learner_mail (
  user_id TEXT NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK (length(kind) <= 120),
  sent_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  PRIMARY KEY (user_id, kind)
) STRICT;
