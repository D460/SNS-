// server/db/init.ts
import Database from 'better-sqlite3';

// データベースファイルを開く（なければ作成される）
const db = new Database('./db/notes.db');

// テーブル作成（なければ作る）
db.exec(`
  CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    content TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

console.log('✅ notes.db 初期化完了');