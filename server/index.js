import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (_, res) => {
  res.send('AI Local Discovery API Running');
});

app.post('/ai-search', (req, res) => {
  const { query } = req.body || {};
  // Placeholder response — replace with real AI backend integration.
  res.json({ results: [`Suggestion for: ${query || 'empty query'}`] });
});

const port = process.env.PORT || 5000;
app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Server running on port ${port}`);
});
