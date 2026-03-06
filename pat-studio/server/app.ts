import express from 'express';
import cors from 'cors';
import petsRouter from './routes/pets.js';
import postsRouter from './routes/posts.js';
import messagesRouter from './routes/messages.js';
import usersRouter from './routes/users.js';
import applicationsRouter from './routes/applications.js';
import favoritesRouter from './routes/favorites.js';
import feedbackRouter from './routes/feedback.js';
import agreementsRouter from './routes/agreements.js';
import myPetsRouter from './routes/my-pets.js';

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
