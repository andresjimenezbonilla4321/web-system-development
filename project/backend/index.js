import express from 'express';

const app = express();

app.use(express.json());

app.get('/api/ping', (request, response) => {
  response.json({ message: 'pong' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});