import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import petsRouter from './routes/pets';
import postsRouter from './routes/posts';
import messagesRouter from './routes/messages';
import usersRouter from './routes/users';
import applicationsRouter from './routes/applications';
import favoritesRouter from './routes/favorites';
import feedbackRouter from './routes/feedback';
import agreementsRouter from './routes/agreements';
import myPetsRouter from './routes/my-pets';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.use('/api/pets', petsRouter);
app.use('/api/posts', postsRouter);
app.use('/api/messages', messagesRouter);
app.use('/api/users', usersRouter);
app.use('/api/applications', applicationsRouter);
app.use('/api/favorites', favoritesRouter);
app.use('/api/feedback', feedbackRouter);
app.use('/api/agreements', agreementsRouter);
app.use('/api/my-pets', myPetsRouter);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

export default app;

if (process.env.VERCEL !== '1') {
  const PORT = process.env.PORT || 3001;
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}
