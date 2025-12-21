import express from 'express';
import cors from 'cors';
import notesRouter from './server2nd/db/routes/notes';

const app = express();
app.use(cors());
app.use(express.json());

// ルーティング
app.use('/api/notes', notesRouter);

app.listen(3001, () => {
  console.log('🚀 Server running on http://localhost:3001');
});