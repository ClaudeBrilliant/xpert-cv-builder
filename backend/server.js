import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { connectDB } from './config/db.js';
import userRoutes from './routes/userRoute.js';
import resumeRoutes from './routes/resumeRoutes.js';
import aiRoutes from './routes/aiRoutes.js';

import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());

//connect db
connectDB();


//middlewares
app.use(express.json());

app.use('/api/auth', userRoutes);
app.use('/api/resume', resumeRoutes);
app.use('/api/ai', aiRoutes);

//make uploads folder static
app.use('/uploads', express.static(path.join(__dirname, '/uploads'),{
    setHeaders: (res, path) => {
        res.set('Access-Control-Allow-Origin', 'http://localhost:5173');
    }
}));

//routes
app.get('/', (req, res) => {
  res.send('API is running...');
});

app.listen(PORT, ()=> {
    console.log(`Server is running on port ${PORT}`);
})

