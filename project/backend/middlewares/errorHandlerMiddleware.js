export const errorHandler = (error, request, response, next) => {
  if (error.type === 'entity.parse.failed') {
    return response.status(400).json({ error: 'malformatted JSON' });
  }
  console.error(error);
  response.status(500).json({ error: 'Internal server error' });
};