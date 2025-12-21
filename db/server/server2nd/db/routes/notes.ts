import { Router } from 'express';
import Database from 'better-sqlite3';

const db = new Database('server2nd/db/data/notes.db');
const router = Router();

// テーブルが無ければ作成
db.prepare(`
  CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )
`).run();

// 全メモ取得
router.get('/', (req, res) => {
  const notes = db.prepare('SELECT * FROM notes ORDER BY created_at DESC').all();
  res.json(notes);
});

// メモ追加
router.post('/', (req, res) => {
  const { title, content } = req.body;
  const stmt = db.prepare('INSERT INTO notes (title, content) VALUES (?, ?)');
  const info = stmt.run(title, content);
  res.json({ id: info.lastInsertRowid });
});

// メモ編集
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { title, content } = req.body;

  const stmt = db.prepare('UPDATE notes SET title = ?, content = ? WHERE id = ?');
  stmt.run(title, content, id);

  res.json({ success: true });
});

// メモ削除
router.delete('/:id', (req, res) => {
  const { id } = req.params;

  const stmt = db.prepare('DELETE FROM notes WHERE id = ?');
  stmt.run(id);

  res.json({ success: true });
});

export default router;