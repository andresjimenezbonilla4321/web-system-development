import express from 'express';
import taskRouter from './routes/taskRoutes.js';

const app = express(); //creo servidor

app.use(express.json());  //middleware 

app.use('/api/tasks', taskRouter); 

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});